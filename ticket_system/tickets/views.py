from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from accounts.models import User

from .models import Ticket
from tickets.pagination import TicketPagination
from tickets.serializer import TicketSerializer

from .services import (
    auto_assign_tickets,
    consume_alerts_from_queue,
    filter_alerts_queryset,
    get_important_alerts,
    clear_all_alerts,
    clear_resolved_alerts,
    process_ticket_action
)


# =========================================================
# Agent Tickets View
# =========================================================
class AgentTicketsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            tickets = Ticket.objects.filter(
                assigned_to=request.user
            ).order_by("priority", "created_at")

            data = [
                {
                    "id": ticket.id,
                    "alert_id": ticket.alert_id,
                    "title": ticket.title,
                    "priority": ticket.priority,
                    "status": ticket.status,
                    "created_at": ticket.created_at
                }
                for ticket in tickets
            ]

            return Response({
                "count": len(data),
                "alerts": data
            })

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# =========================================================
# All Alerts View
# =========================================================
class AllAlertsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            tickets = Ticket.objects.all().order_by(
                "-created_at"
            )

            data = [
                {
                    "id": ticket.id,
                    "alert_id": ticket.alert_id,
                    "title": ticket.title,
                    "priority": ticket.priority,
                    "status": ticket.status,
                    "site": ticket.site,
                    "camera": ticket.camera,
                    "created_at": ticket.created_at
                }
                for ticket in tickets
            ]

            return Response(data)

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# =========================================================
# Filter Alerts by Selected Priority :: 
# GET /filter-alerts/              -> High Priority (default)
# GET /filter-alerts/?priority=2   -> Medium Priority
# GET /filter-alerts/?priority=3   -> Low Priority
# =========================================================
class FilteredAlertsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            selected_priority = int(
                request.query_params.get(
                    "priority",
                    1
                )
            )

            queryset = Ticket.objects.all()

            tickets = filter_alerts_queryset(
                queryset,
                selected_priority
            )

            data = [
                {
                    "id": ticket.id,
                    "alert_id": ticket.alert_id,
                    "title": ticket.title,
                    "priority": ticket.priority,
                    "status": ticket.status,
                    "created_at": ticket.created_at
                }
                for ticket in tickets
            ]

            return Response(
                {
                    "count": len(data),
                    "alerts": data
                },
                status=status.HTTP_200_OK
            )

        except ValueError:
            return Response(
                {"error": "Priority must be 1, 2, or 3"},
                status=status.HTTP_400_BAD_REQUEST
            )

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# =========================================================
# Important Alerts
# =========================================================
class ImportantAlertsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            tickets = get_important_alerts()

            data = [
                {
                    "id": ticket.id,
                    "alert_id": ticket.alert_id,
                    "title": ticket.title,
                    "priority": ticket.priority,
                    "status": ticket.status,
                    "created_at": ticket.created_at
                }
                for ticket in tickets
            ]

            return Response({
                "count": len(data),
                "alerts": data
            })

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# =========================================================
# Consume Alerts from Queue
# =========================================================
class ConsumeAlertsAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            limit = int(
                request.query_params.get("limit", 5)
            )

            result = consume_alerts_from_queue(limit)

            return Response({
                "message": "Alerts consumed successfully",
                "details": result
            })

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# =========================================================
# Clear Alerts
# =========================================================
class ClearAlertsAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            mode = request.query_params.get(
                "type",
                "resolved"
            )

            if mode == "all":
                deleted_count = clear_all_alerts()
            else:
                deleted_count = clear_resolved_alerts()

            return Response({
                "message": "Alerts cleared successfully",
                "deleted_count": deleted_count
            })

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# =========================================================
# Latest Alerts
# =========================================================
class LatestAlertsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            limit = int(
                request.query_params.get("limit", 10)
            )

            tickets = Ticket.objects.all().order_by(
                "priority",
                "-created_at"
            )[:limit]

            data = [
                {
                    "id": ticket.id,
                    "alert_id": ticket.alert_id,
                    "title": ticket.title,
                    "priority": ticket.priority,
                    "status": ticket.status,
                    "created_at": ticket.created_at
                }
                for ticket in tickets
            ]

            return Response({
                "count": len(data),
                "alerts": data
            })

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# =========================================================
# Agent Ticket Actions
# =========================================================
class AgentTicketActionView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        try:
            if request.user.role != "MONITORING_AGENT":
                return Response(
                    {"error": "Only monitoring agents allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )

            action = request.data.get("action")

            if not action:
                return Response(
                    {"error": "Action is required"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            result = process_ticket_action(
                ticket_id=pk,
                user=request.user,
                action=action
            )

            if result.get("error"):
                return Response(
                    result,
                    status=status.HTTP_400_BAD_REQUEST
                )

            ticket = result["ticket"]

            return Response({
                "message": result["message"],
                "ticket_id": ticket.id,
                "status": ticket.status,
                "priority": ticket.priority,
                "assigned_to": (
                    ticket.assigned_to.username
                    if ticket.assigned_to else None
                ),
                "is_active_ticket": ticket.is_active_ticket,
                "resolved_at": ticket.resolved_at
            })

        except Ticket.DoesNotExist:
            return Response(
                {"error": "Ticket not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# =========================================================
# Team Lead Auto Assign
# =========================================================
class AutoAssignTicketsView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            # Only Team Lead can auto assign
            if request.user.role != "TEAM_LEAD":
                return Response(
                    {"error": "Only team leads allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )

            # Check if active monitoring agents are available
            available_agents = User.objects.filter(
                role="MONITORING_AGENT",
                team_lead=request.user,
                is_active=True
            )

            if not available_agents.exists():
                return Response(
                    {"error": "No available agents found"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            # Check if NEW unassigned tickets exist
            pending_tickets = Ticket.objects.filter(
                assigned_to__isnull=True,
                status="NEW"
            )

            if not pending_tickets.exists():
                return Response(
                    {"error": "No new tickets available"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            # Auto assign tickets
            result = auto_assign_tickets(request.user)

            return Response(
                result,
                status=status.HTTP_200_OK
            )

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# =========================================================
# Ticket List View : All Tickets
# =========================================================
class TicketListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        queryset = Ticket.objects.select_related(
            "assigned_to"
        ).order_by("-created_at")

        status_filter = request.query_params.get(
            "status"
        )
        priority_filter = request.query_params.get(
            "priority"
        )
        assigned_to_filter = request.query_params.get(
            "assigned_to"
        )

        if status_filter:
            queryset = queryset.filter(
                status=status_filter
            )

        if priority_filter:
            queryset = queryset.filter(
                priority=int(priority_filter)
            )

        if assigned_to_filter:
            queryset = queryset.filter(
                assigned_to__username=assigned_to_filter
            )

        paginator = TicketPagination()

        paginated_queryset = paginator.paginate_queryset(
            queryset,
            request
        )

        serializer = TicketSerializer(
            paginated_queryset,
            many=True
        )

        return paginator.get_paginated_response(
            serializer.data
        )


# =========================================================
# Agent Ticket List : Ticket List Of Authenticated Agent
# =========================================================
class AgentTicketListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        queryset = Ticket.objects.select_related(
            "assigned_to"
        ).filter(
            assigned_to=request.user
        ).order_by("-created_at")

        paginator = TicketPagination()

        paginated_queryset = paginator.paginate_queryset(
            queryset,
            request
        )

        serializer = TicketSerializer(
            paginated_queryset,
            many=True
        )

        return paginator.get_paginated_response(
            serializer.data
        )

# =========================================================
# Resolve Ticket View
#
# API:
# POST /resolve/<ticket_id>/
# =========================================================
class ResolveTicketsView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        try:
            if request.user.role != "MONITORING_AGENT":
                return Response(
                    {"error": "Only monitoring agents allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )

            result = resolve_ticket_service(
                ticket_id=pk,
                user=request.user
            )

            if result.get("error"):
                return Response(
                    {"error": result["error"]},
                    status=status.HTTP_400_BAD_REQUEST
                )

            ticket = result["ticket"]
            next_ticket = result["next_ticket"]

            return Response(
                {
                    "message": result["message"],
                    "ticket_id": ticket.id,
                    "status": ticket.status,
                    "resolved_at": ticket.resolved_at,
                    "next_ticket_id": (
                        next_ticket.id
                        if next_ticket else None
                    )
                },
                status=status.HTTP_200_OK
            )

        except Ticket.DoesNotExist:
            return Response(
                {"error": "Ticket not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )