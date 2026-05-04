from django.shortcuts import render

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from .models import Client
from .serializers import ClientSerializer


# =====================================================
# CREATE CLIENT
# POST /api/clients/create/
# Body:
# {
#   "company_name": "ABC Pvt Ltd",
#   "contact_person": "John",
#   "email": "john@abc.com",
#   "phone": "9876543210",
#   "address": "Kochi"
# }
# =====================================================
class ClientCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        if request.user.role != "SECURITY_ADMIN":
            return Response(
                {"error": "Only security admin allowed"},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = ClientSerializer(
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# =====================================================
# LIST CLIENTS
# GET /api/clients/
# =====================================================
class ClientListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role != "SECURITY_ADMIN":
            return Response(
                {"error": "Only security admin allowed"},
                status=status.HTTP_403_FORBIDDEN
            )

        clients = Client.objects.all().order_by(
            "-created_at"
        )

        serializer = ClientSerializer(
            clients,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


# =====================================================
# CLIENT DETAIL
# GET /api/clients/<id>/
# Example:
# GET /api/clients/1/
# =====================================================
# UPDATE CLIENT
# PUT /api/clients/<id>/
# Body:
# {
#   "company_name": "New Name"
# }
# =====================================================
# DELETE CLIENT
# API:
# DELETE /api/clients/<id>/
# =====================================================
class ClientDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get_object(self, pk):
        return Client.objects.get(id=pk)

    # Get single client
    def get(self, request, pk):
        if request.user.role != "SECURITY_ADMIN":
            return Response(
                {"error": "Only security admin allowed"},
                status=status.HTTP_403_FORBIDDEN
            )

        client = self.get_object(pk)

        serializer = ClientSerializer(client)

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

    # Update client
    def put(self, request, pk):
        if request.user.role != "SECURITY_ADMIN":
            return Response(
                {"error": "Only security admin allowed"},
                status=status.HTTP_403_FORBIDDEN
            )

        client = self.get_object(pk)

        serializer = ClientSerializer(
            client,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_200_OK
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # Delete client
    def delete(self, request, pk):
        if request.user.role != "SECURITY_ADMIN":
            return Response(
                {"error": "Only security admin allowed"},
                status=status.HTTP_403_FORBIDDEN
            )

        client = self.get_object(pk)
        client.delete()

        return Response(
            {"message": "Client deleted successfully"},
            status=status.HTTP_200_OK
        )