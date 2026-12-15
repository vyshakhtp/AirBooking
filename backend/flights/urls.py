from django.urls import path

from .views import (
    FlightListCreateView,
    FlightDetailView,
    FlightSearchView
)


urlpatterns = [

    path('', FlightListCreateView.as_view(), name='flight_list'),

    path('search/', FlightSearchView.as_view(), name='flight_search'),

    path('<int:pk>/', FlightDetailView.as_view(), name='flight_detail'),

]