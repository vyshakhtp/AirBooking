from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from flights.models import Flight
from .models import Booking
from .serializers import BookingSerializer
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone


class BookingListCreateView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        bookings = Booking.objects.filter(
            user=request.user
        ).order_by('-created_at')

        serializer = BookingSerializer(bookings, many=True)

        return Response(serializer.data)

    def post(self, request):

        if request.user.approval_status != 'approved':
            return Response(
                {"error": "Your account is not approved."},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = BookingSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        flight_id = serializer.validated_data['flight'].id
        number_of_seats = serializer.validated_data['number_of_seats']

        with transaction.atomic():

            flight = get_object_or_404(
                Flight.objects.select_for_update(),
                id=flight_id
            )

            if flight.status == 'cancelled':
                return Response(
                    {"error": "This flight has been cancelled."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if flight.available_seats < number_of_seats:
                return Response(
                    {"error": "Not enough seats available."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            total_price = flight.price * number_of_seats

            flight.available_seats -= number_of_seats
            flight.save(update_fields=['available_seats'])

            booking = serializer.save(
                user=request.user,
                flight=flight,
                total_price=total_price
            )

        response_serializer = BookingSerializer(booking)

        return Response(
            {
                "message": "Booking created successfully. Complete payment to confirm.",
                "booking": response_serializer.data
            },
            status=status.HTTP_201_CREATED
        )

class PaymentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, booking_id):

        booking = get_object_or_404(
            Booking,
            id=booking_id,
            user=request.user
        )

        if booking.booking_status == 'cancelled':
            return Response(
                {"error": "Cannot pay for a cancelled booking."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if booking.payment_status == 'paid':
            return Response(
                {"message": "Payment already completed."},
                status=status.HTTP_400_BAD_REQUEST
            )

        payment_status = request.data.get('payment_status')

        if payment_status == 'success':

            booking.payment_status = 'paid'
            booking.booking_status = 'confirmed'

            booking.save()

            return Response(
                {
                    "message": "Payment successful. Booking confirmed.",
                    "booking_reference": booking.booking_reference,
                    "payment_status": booking.payment_status,
                    "booking_status": booking.booking_status
                },
                status=status.HTTP_200_OK
            )

        elif payment_status == 'failed':

            booking.payment_status = 'failed'
            booking.save()

            return Response(
                {
                    "message": "Payment failed.",
                    "payment_status": booking.payment_status,
                    "booking_status": booking.booking_status
                },
                status=status.HTTP_200_OK
            )

        return Response(
            {"error": "Invalid payment status. Use success or failed."},
            status=status.HTTP_400_BAD_REQUEST
        )

class BookingCancelView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, booking_id):

        with transaction.atomic():

            booking = get_object_or_404(
                Booking.objects.select_for_update(),
                id=booking_id,
                user=request.user
            )

            if booking.booking_status == 'cancelled':
                return Response(
                    {"error": "This booking is already cancelled."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            flight = Flight.objects.select_for_update().get(
                id=booking.flight_id
            )

            flight.available_seats += booking.number_of_seats

            flight.save(update_fields=['available_seats'])

            booking.booking_status = 'cancelled'
            booking.save(update_fields=['booking_status'])

        return Response(
            {
                "message": "Booking cancelled successfully.",
                "booking_reference": booking.booking_reference,
                "booking_status": booking.booking_status,
                "available_seats": flight.available_seats
            },
            status=status.HTTP_200_OK
        )

class MyTripsView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        trips = Booking.objects.filter(
            user=request.user
        ).select_related('flight').order_by('-created_at')

        trip_type = request.query_params.get('type')

        if trip_type == 'upcoming':
            trips = trips.filter(
                flight__departure_time__gte=timezone.now(),
                booking_status='confirmed'
            )

        elif trip_type == 'completed':
            trips = trips.filter(
                flight__departure_time__lt=timezone.now(),
                booking_status='confirmed'
            )

        elif trip_type == 'cancelled':
            trips = trips.filter(
                booking_status='cancelled'
            )

        serializer = BookingSerializer(trips, many=True)

        return Response(serializer.data)

class BookingDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, booking_id):

        booking = get_object_or_404(
            Booking,
            id=booking_id,
            user=request.user
        )

        serializer = BookingSerializer(booking)

        return Response(serializer.data)