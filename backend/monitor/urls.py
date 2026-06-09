from django.urls import path
from .views import ServiceMonitoringView

urlpatterns = [
    path('monitor-service/', ServiceMonitoringView.as_view(), name='monitor-service'),
]
