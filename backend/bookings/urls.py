from django.urls import path

from .views import (
    BookingListCreateView,
    PaymentView,
    BookingCancelView,
    MyTripsView,
    BookingDetailView
)

urlpatterns = [

    path('', BookingListCreateView.as_view(), name='booking_list_create'),
    path('<int:booking_id>/payment/',PaymentView.as_view(),name='booking_payment'),
    path('<int:booking_id>/cancel/',BookingCancelView.as_view(),name='booking_cancel'),
    path('my-trips/', MyTripsView.as_view(), name='my_trips'),
    path('<int:booking_id>/', BookingDetailView.as_view(), name='booking_detail'),
]