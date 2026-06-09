from django.urls import path
from .views import *
urlpatterns = [
    path('scan/',ScanHostView.as_view(), name='scan'),
]
