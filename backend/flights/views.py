from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from .models import Flight
from .serializers import FlightSerializer


class FlightListCreateView(generics.ListCreateAPIView):

    queryset = Flight.objects.all()
    serializer_class = FlightSerializer

    def get_permissions(self):

        if self.request.method == 'POST':
            return [IsAdminUser()]

        return [IsAuthenticated()]


class FlightDetailView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Flight.objects.all()
    serializer_class = FlightSerializer

    def get_permissions(self):

        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsAdminUser()]

        return [IsAuthenticated()]


class FlightSearchView(generics.ListAPIView):

    serializer_class = FlightSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        queryset = Flight.objects.filter(
            available_seats__gt=0
        ).exclude(status='cancelled')

        departure = self.request.query_params.get('departure')
        arrival = self.request.query_params.get('arrival')
        date = self.request.query_params.get('date')

        if departure:
            queryset = queryset.filter(
                departure_airport__icontains=departure
            )

        if arrival:
            queryset = queryset.filter(
                arrival_airport__icontains=arrival
            )

        if date:
            queryset = queryset.filter(
                departure_time__date=date
            )

        return queryset