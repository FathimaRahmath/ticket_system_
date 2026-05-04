from django.core.exceptions import ValidationError
from django.utils.dateparse import parse_datetime
from django.utils.timezone import now
from django.db import transaction
from django.conf import settings

import pika
import json

from .models import Ticket
from accounts.models import User
from .constants import (
    PRIORITY_MAP,
    IGNORE_ALERTS,
    IMPORTANT_ALERTS
)


MAX_TICKETS = 10


# =========================================================
# Priority Helpers
# =========================================================
def get_priority(alert_type):
    return PRIORITY_MAP.get(
        (alert_type or "").strip().lower(),
        3
    )


# =========================================================
# Create Ticket from Alert
# =========================================================
def create_ticket_from_alert(data):
    alert_id = data.get("alert_id")

    if Ticket.objects.filter(alert_id=alert_id).exists():
        return None

    title = data.get("title", "")
    priority = get_priority(title)

    timestamp = data.get("timestamp")

    if not timestamp:
        timestamp = now().isoformat()

    return Ticket.objects.create(
        alert_id=alert_id,
        title=title,
        description=data.get("description", ""),
        site=data.get("site"),
        camera=data.get("camera"),
        priority=priority,
        created_at=parse_datetime(timestamp)
    )



# ==================================================================
# Filter Alerts by Selected Priority :: Default Priority = 1 (High)
# ==================================================================
def filter_alerts_queryset(
    queryset,
    selected_priority=1
):
    filtered = []

    for ticket in queryset:
        alert_type = (
            ticket.title or ""
        ).strip().lower()

        # ignore unwanted alerts
        if alert_type in IGNORE_ALERTS:
            continue

        # filter selected priority
        if ticket.priority != int(selected_priority):
            continue

        filtered.append(ticket)

    return filtered


# =========================================================
# Important Alerts
# =========================================================
def get_important_alerts():
    return Ticket.objects.exclude(
        title__in=IGNORE_ALERTS
    ).filter(
        title__in=[x.title() for x in IMPORTANT_ALERTS]
    ).order_by(
        "priority",
        "created_at"
    )


# =========================================================
# Assign Ticket
# =========================================================
def assign_ticket(ticket, agent):
    active_count = Ticket.objects.filter(
        assigned_to=agent,
        status__in=[
            "ASSIGNED",
            "IN_PROGRESS",
            "PENDING"
        ]
    ).count()

    if active_count >= MAX_TICKETS:
        raise ValidationError(
            "Agent reached maximum ticket limit"
        )

    ticket.assigned_to = agent
    ticket.status = "ASSIGNED"
    ticket.save()

    return ticket


# =========================================================
# Start Ticket
# =========================================================
def start_ticket(ticket, agent):
    Ticket.objects.filter(
        assigned_to=agent,
        is_active_ticket=True
    ).update(
        is_active_ticket=False
    )

    ticket.status = "IN_PROGRESS"
    ticket.is_active_ticket = True
    ticket.save()

    return ticket


# =========================================================
# Resolve Ticket
# =========================================================
def resolve_ticket(ticket):
    ticket.status = "RESOLVED"
    ticket.is_active_ticket = False
    ticket.resolved_at = now()
    ticket.save()

    return ticket


# =========================================================
# Auto Assign Tickets (By Team Lead)
# =========================================================
def auto_assign_tickets(team_lead):
    agents = list(
        User.objects.filter(
            role="MONITORING_AGENT",
            team_lead=team_lead,
            is_active=True
        )
    )

    # no agents
    if not agents:
        return {
            "error": "No agents available"
        }

    tickets = Ticket.objects.filter(
        assigned_to__isnull=True,
        status="NEW"
    ).order_by(
        "priority",
        "created_at"
    )

    # no tickets
    if not tickets.exists():
        return {
            "error": "No new tickets available"
        }

    assigned_count = 0
    agent_index = 0

    # current workload per agent
    workload = {
        agent.id: Ticket.objects.filter(
            assigned_to=agent,
            status__in=[
                "ASSIGNED",
                "IN_PROGRESS",
                "PENDING"
            ]
        ).count()
        for agent in agents
    }

    for ticket in tickets:
        attempts = 0

        while attempts < len(agents):
            agent = agents[agent_index]

            # assign only if agent has free slot
            if workload[agent.id] < MAX_TICKETS:
                ticket.assigned_to = agent
                ticket.status = "ASSIGNED"
                ticket.save()

                workload[agent.id] += 1
                assigned_count += 1

                # move to next agent
                agent_index = (
                    agent_index + 1
                ) % len(agents)

                break

            # try next agent
            agent_index = (
                agent_index + 1
            ) % len(agents)

            attempts += 1

    return {
        "message": "Tickets auto-assigned successfully",
        "assigned": assigned_count
    }


# =========================================================
# Assign Next Ticket After Resolve
# =========================================================
def assign_next_ticket(agent):
    active_count = Ticket.objects.filter(
        assigned_to=agent,
        status__in=[
            "ASSIGNED",
            "IN_PROGRESS",
            "PENDING"
        ]
    ).count()

    if active_count >= MAX_TICKETS:
        return None

    next_ticket = Ticket.objects.filter(
        assigned_to__isnull=True,
        status="NEW"
    ).order_by(
        "priority",
        "created_at"
    ).first()

    if not next_ticket:
        return None

    next_ticket.assigned_to = agent
    next_ticket.status = "ASSIGNED"
    next_ticket.save()

    return next_ticket


# =========================================================
# Process Ticket Action
# forward-only workflow
# =========================================================
def process_ticket_action(ticket_id, user, action):
    with transaction.atomic():
        ticket = Ticket.objects.select_for_update().get(
            id=ticket_id
        )

        action = action.lower()

        if action == "take":
            if ticket.assigned_to:
                return {"error": "Ticket already assigned"}

            if ticket.status != "NEW":
                return {"error": "Only NEW tickets can be taken"}

            assign_ticket(ticket, user)

            return {
                "message": "Ticket assigned",
                "ticket": ticket
            }

        if ticket.assigned_to != user:
            return {"error": "Not your ticket"}

        if action == "start":
            if ticket.status != "ASSIGNED":
                return {
                    "error": "Only ASSIGNED ticket can start"
                }

            start_ticket(ticket, user)

        elif action == "pending":
            if ticket.status != "IN_PROGRESS":
                return {
                    "error": "Only IN_PROGRESS can go pending"
                }

            ticket.status = "PENDING"
            ticket.is_active_ticket = False
            ticket.save()

        elif action == "park":
            if ticket.status not in [
                "ASSIGNED",
                "IN_PROGRESS",
                "PENDING"
            ]:
                return {
                    "error": "Cannot park this ticket"
                }

            ticket.status = "PARKED"
            ticket.is_active_ticket = False
            ticket.save()

        elif action == "resolve":
            if ticket.status != "IN_PROGRESS":
                return {
                    "error": "Only IN_PROGRESS can resolve"
                }

            resolve_ticket(ticket)

            assign_next_ticket(user)

        elif action == "reopen":
            if ticket.status != "RESOLVED":
                return {
                    "error": "Only RESOLVED can reopen"
                }

            ticket.status = "ASSIGNED"
            ticket.save()

        else:
            return {
                "error": "Invalid action"
            }

        return {
            "message": f"{action} successful",
            "ticket": ticket
        }


# =========================================================
# Consume Alerts from Queue
# =========================================================
def consume_alerts_from_queue(max_messages=10):
    count = 0
    results = []

    credentials = pika.PlainCredentials(
        settings.RABBITMQ["USER"],
        settings.RABBITMQ["PASSWORD"]
    )

    connection = pika.BlockingConnection(
        pika.ConnectionParameters(
            host=settings.RABBITMQ["HOST"],
            port=settings.RABBITMQ["PORT"],
            virtual_host=settings.RABBITMQ.get(
                "VHOST",
                "/"
            ),
            credentials=credentials
        )
    )

    channel = connection.channel()

    channel.queue_declare(
        queue=settings.RABBITMQ["QUEUE"],
        durable=True
    )

    for method_frame, properties, body in channel.consume(
        settings.RABBITMQ["QUEUE"],
        inactivity_timeout=2
    ):
        if not body:
            break

        try:
            data = json.loads(body)

            ticket = create_ticket_from_alert(data)

            if ticket:
                results.append(
                    f"Created ticket {ticket.id}"
                )
            else:
                results.append(
                    "Duplicate skipped"
                )

            channel.basic_ack(
                method_frame.delivery_tag
            )

            count += 1

            if count >= max_messages:
                break

        except Exception as e:
            results.append(
                f"Error: {str(e)}"
            )

            channel.basic_nack(
                method_frame.delivery_tag,
                requeue=True
            )

    channel.close()
    connection.close()

    return results


# =========================================================
# Clear Alerts
# =========================================================
def clear_all_alerts():
    count, _ = Ticket.objects.all().delete()
    return count


def clear_resolved_alerts():
    count, _ = Ticket.objects.filter(
        status="RESOLVED"
    ).delete()

    return count


# =========================================================
# Get All Tickets
# =========================================================
def get_all_tickets():
    tickets = Ticket.objects.select_related(
        "assigned_to"
    ).all()

    return [
        {
            "alert_id": ticket.alert_id,
            "title": ticket.title,
            "status": ticket.status,
            "assigned_to": (
                ticket.assigned_to.username
                if ticket.assigned_to else None
            ),
        }
        for ticket in tickets
    ]
    
    
# =========================================================
# Resolve Ticket + Assign Next Ticket
# =========================================================
def resolve_ticket_service(ticket_id, user):
    with transaction.atomic():
        ticket = Ticket.objects.select_for_update().get(
            id=ticket_id
        )

        # only assigned agent can resolve
        if ticket.assigned_to != user:
            return {
                "error": "Not your ticket"
            }

        # only IN_PROGRESS can resolve
        if ticket.status != "IN_PROGRESS":
            return {
                "error": "Only IN_PROGRESS ticket can resolve"
            }

        # resolve current ticket
        ticket.status = "RESOLVED"
        ticket.is_active_ticket = False
        ticket.resolved_at = now()
        ticket.save()

        # assign next ticket automatically
        next_ticket = assign_next_ticket(user)

        return {
            "message": "Ticket resolved successfully",
            "ticket": ticket,
            "next_ticket": next_ticket
        }