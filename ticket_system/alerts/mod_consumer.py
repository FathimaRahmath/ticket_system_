import pika
import json
import os
import sys
import django
import traceback

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(BASE_DIR)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ticket_system.settings')

django.setup()

from django.conf import settings
from tickets.services import create_ticket_from_alert
from django.utils.timezone import now

MAX_MESSAGES = 1000
IDLE_TIMEOUT = 60
count = 0


def callback(ch, method, properties, body):
    global count

    try:
        # Decode incoming message
        data = json.loads(body)

        # Ensure timestamp exists
        if not isinstance(data.get("timestamp"), str):
            data["timestamp"] = now().isoformat()

        # Create ticket
        ticket = create_ticket_from_alert(data)

        if ticket:
            print(f"✅ Ticket created: {ticket.id}")
        else:
            print("⚠️ Duplicate alert ignored")

        # Acknowledge message
        ch.basic_ack(delivery_tag=method.delivery_tag)

        count += 1
        print(f"📊 Processed: {count}/{MAX_MESSAGES}")

        # Stop after reaching max messages
        if count >= MAX_MESSAGES:
            print("🛑 Reached message limit, stopping consumer...")
            ch.stop_consuming()

    except Exception as e:
        print("❌ Error processing message:", e)
        traceback.print_exc()

        # Acknowledge failed message to avoid infinite retry loop
        ch.basic_ack(delivery_tag=method.delivery_tag)


def start():
    try:
        # RabbitMQ credentials
        credentials = pika.PlainCredentials(
            settings.RABBITMQ["USER"],
            settings.RABBITMQ["PASSWORD"]
        )

        # Connection settings
        connection_params = pika.ConnectionParameters(
            host=settings.RABBITMQ["HOST"],
            port=settings.RABBITMQ["PORT"],
            virtual_host=settings.RABBITMQ.get("VHOST", "/"),
            credentials=credentials,
            heartbeat=600,
            blocked_connection_timeout=30
        )

        # Connect to RabbitMQ
        connection = pika.BlockingConnection(connection_params)
        channel = connection.channel()

        # Declare queue
        channel.queue_declare(
            queue=settings.RABBITMQ["QUEUE"],
            durable=True
        )

        # Fair dispatch (one message at a time)
        channel.basic_qos(prefetch_count=1)

        print(f"🚀 Listening on queue: {settings.RABBITMQ['QUEUE']}")
        print(f"⏳ Auto-timeout: {IDLE_TIMEOUT} seconds")
        print(f"📦 Max messages: {MAX_MESSAGES}")

        # Consume messages with inactivity timeout
        for method, properties, body in channel.consume(
            settings.RABBITMQ["QUEUE"],
            inactivity_timeout=IDLE_TIMEOUT
        ):
            # Stop if idle too long
            if body is None:
                print(f"⏰ No messages for {IDLE_TIMEOUT} seconds. Stopping...")
                break

            callback(channel, method, properties, body)

            # Stop if message limit reached
            if count >= MAX_MESSAGES:
                break

        # Clean shutdown
        channel.cancel()
        connection.close()
        print("🔒 Consumer stopped cleanly")

    except Exception as e:
        print("❌ Consumer startup failed:", e)
        traceback.print_exc()


if __name__ == "__main__":
    start()