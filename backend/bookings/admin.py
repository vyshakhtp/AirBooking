from django.contrib import admin
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):

    list_display = (
        'booking_reference',
        'user',
        'flight',
        'passenger_name',
        'number_of_seats',
        'total_price',
        'booking_status',
        'payment_status',
    )

    list_filter = (
        'booking_status',
        'payment_status',
    )

    search_fields = (
        'booking_reference',
        'passenger_name',
        'passenger_email',
    )