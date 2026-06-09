from django.urls import path
from .views import PacketCaptureView

urlpatterns = [
    path('capture-packets/', PacketCaptureView.as_view(), name='packet-capture'),
]
