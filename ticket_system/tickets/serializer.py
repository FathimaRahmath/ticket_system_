from rest_framework import serializers
from .models import Ticket


class TicketSerializer(serializers.ModelSerializer):
    assigned_to = serializers.CharField(source="assigned_to.username", read_only=True) #assigned_by = serializers.CharField(source="assigned_by.username", read_only=True)

    class Meta:
        model = Ticket
        fields = [
            "id",
            "alert_id",
            "title",
            "description",
            "site",
            "camera",
            "priority",
            "status",
            "assigned_to",# "assigned_by",
            "created_at",
            "received_at",
        ]