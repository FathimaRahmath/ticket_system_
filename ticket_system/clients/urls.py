from django.urls import path
from .views import ClientCreateView, ClientListView, ClientDetailView

urlpatterns = [
    path("create/", ClientCreateView.as_view(), name="client-create"),
    path("", ClientListView.as_view(), name="client-list"),
    path("<int:pk>/", ClientDetailView.as_view(), name="client-detail"),
]