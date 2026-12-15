from django.urls import path
from .views import RegisterView,LoginView,PendingUsersView,ApproveUserView,RejectUserView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('admin/users/pending/', PendingUsersView.as_view(), name='pending_users'),
    path('admin/users/<int:user_id>/approve/', ApproveUserView.as_view(), name='approve_user'),
    path('admin/users/<int:user_id>/reject/', RejectUserView.as_view(), name='reject_user'),
]