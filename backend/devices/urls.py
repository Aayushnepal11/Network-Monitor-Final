from django.urls import path
from .views import AllDevicesAPIView, UpdateDeviceStatus, DeviceConfiguration, DeviceRunningConfig, DeviceVersions

urlpatterns = [
    path('all-routers/', AllDevicesAPIView.as_view(), name='devices'),
    path('update-status/<id>/', UpdateDeviceStatus.as_view(), name='device-status'),    
    path('device-config/<id>/', DeviceConfiguration.as_view(), name='device-config'),  
    path('device-version/<id>/', DeviceVersions.as_view(), name='device-version'),  
    path('device-run-config/<id>/', DeviceRunningConfig.as_view(), name='device-run-config'),  
]
