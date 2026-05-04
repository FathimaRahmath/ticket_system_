from django.urls import path
from .views import (
    AllAlertsView,
    FilteredAlertsView,
    ImportantAlertsView,
    ConsumeAlertsAPIView,
    ClearAlertsAPIView,
    LatestAlertsView,
    AgentTicketActionView,
    AutoAssignTicketsView,
    ResolveTicketsView,
    TicketListView,
    AgentTicketListView,
)

urlpatterns = [
    path("all-alerts/", AllAlertsView.as_view(), name="all-alerts"),
    path("filter-alerts/", FilteredAlertsView.as_view(), name="filter-alerts"),
    path("important-alerts/", ImportantAlertsView.as_view(), name="important-alerts"),
    path("consume-alerts/", ConsumeAlertsAPIView.as_view(), name="consume-alerts"),
    path("clear-alerts/", ClearAlertsAPIView.as_view(), name="clear-alerts"),
    path("latest-alerts/", LatestAlertsView.as_view(), name="latest-alerts"),

    path("tickets/action/<int:pk>/", AgentTicketActionView.as_view(), name="ticket-action"),
    path("tickets/resolve/<int:pk>/", ResolveTicketsView.as_view(), name="resolve-ticket"),
    path("tickets/auto-assign/", AutoAssignTicketsView.as_view(), name="auto-assign"),

    path("tickets/", TicketListView.as_view(), name="ticket-list"),
    path("agent/tickets/", AgentTicketListView.as_view(), name="agent-tickets"),
    
    
]