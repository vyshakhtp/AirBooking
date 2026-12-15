from django.db import models
from django.conf import settings
from django.core.validators import MinValueValidator
import uuid


def generate_booking_reference():
    return uuid.uuid4().hex[:10].upper()


class Booking(models.Model):

    BOOKING_STATUS = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
    ]

    PAYMENT_STATUS = [
        ('pending', 'Pending'),
        ('paid', 'Paid'),
        ('failed', 'Failed'),
    ]

    booking_reference = models.CharField(
        max_length=10,
        unique=True,
        default=generate_booking_reference
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    flight = models.ForeignKey(
        'flights.Flight',
        on_delete=models.PROTECT,
        related_name='bookings'
    )

    passenger_name = models.CharField(max_length=100)

    passenger_email = models.EmailField()

    number_of_seats = models.PositiveIntegerField(
        validators=[MinValueValidator(1)]
    )

    total_price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    booking_status = models.CharField(
        max_length=20,
        choices=BOOKING_STATUS,
        default='pending'
    )

    payment_status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS,
        default='pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.booking_reference