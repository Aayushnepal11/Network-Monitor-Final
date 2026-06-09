from rest_framework import serializers
from .models import Devices

class AllDevicesSerializers(serializers.ModelSerializer):
    class Meta:
        model = Devices
        fields = '__all__'

class DeviceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Devices
        fields = ['is_active']