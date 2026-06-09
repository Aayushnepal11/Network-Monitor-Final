from django.urls import path
from .views import ScannerAPIView, WhoIsAPIView, PingAPIView, TracerouteAPIView, PasswordGenerator

urlpatterns = [
    path('scanner/', ScannerAPIView.as_view(), name='scanner'),
    path('whois/', WhoIsAPIView.as_view(), name='whois'),
    path('ping/', PingAPIView.as_view(), name='ping'),
    path('traceroute/', TracerouteAPIView.as_view(), name='traceroute'),
    path('password_generator/', PasswordGenerator.as_view(), name='password_generator'),
]
