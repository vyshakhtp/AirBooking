from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny,IsAdminUser
from .serializers import RegisterSerializer
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import CustomTokenObtainPairSerializer
from django.shortcuts import get_object_or_404
from .models import User

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Registration successful. Waiting for admin approval."
                },
                status=status.HTTP_201_CREATED
            )
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
class LoginView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class PendingUsersView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        users = User.objects.filter(
            approval_status='pending'
        )
        data = []
        for user in users:
            data.append({
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'approval_status': user.approval_status
            })
        return Response(data, status=status.HTTP_200_OK)

class ApproveUserView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, user_id):

        user = get_object_or_404(User, id=user_id)
        if user.approval_status == 'approved':
            return Response(
                {"message": "User is already approved."},
                status=status.HTTP_400_BAD_REQUEST
            )
        user.approval_status = 'approved'
        user.save()
        return Response(
            {"message": "User approved successfully."},
            status=status.HTTP_200_OK
        )

class RejectUserView(APIView):

    permission_classes = [IsAdminUser]

    def post(self, request, user_id):

        user = get_object_or_404(User, id=user_id)

        if user.approval_status == 'rejected':
            return Response(
                {"message": "User is already rejected."},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.approval_status = 'rejected'
        user.save()

        return Response(
            {"message": "User rejected successfully."},
            status=status.HTTP_200_OK
        )

