from rest_framework.response import Response
from rest_framework import status
from rest_framework.views import APIView
from .serializers import AllDevicesSerializers, DeviceSerializer
from .models import Devices
from rest_framework.permissions import IsAuthenticated
from netmiko import Netmiko, NetMikoAuthenticationException

class AllDevicesAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        user = self.request.user
        devices = Devices.objects.filter(user=user)
        serializer = AllDevicesSerializers(devices, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class UpdateDeviceStatus(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, id):
        try:
            device = Devices.objects.get(id=id)
        except Devices.DoesNotExist:
            return Response({"error": "Device Does not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = DeviceSerializer(device, data=request.data)
        if serializer.is_valid(raise_exception=True):
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.error_messages, status=status.HTTP_400_BAD_REQUEST)
    
class DeviceConfiguration(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request, id):
        try:
            device = Devices.objects.get(id=id)
            connection = Netmiko(device.hostname,
                                username=device.username,
                                password=device.password, 
                                port=device.port,
                                device_type=device.device_type,
                                timeout=1000,
                                )
            command = connection.send_command("show ip interface brief")
            return Response({"interface": command}, status=status.HTTP_200_OK)
        except NetMikoAuthenticationException:
            return Response({"error": "Failed to fetched data"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class DeviceVersions(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request, id):
        try:
            device = Devices.objects.get(id=id)
            connection = Netmiko(device.hostname,
                                username=device.username,
                                password=device.password, 
                                port=device.port,
                                device_type=device.device_type,
                                timeout=1000,
                                )
            command = connection.send_command("show version")
            return Response({"interface": command}, status=status.HTTP_200_OK)
        except NetMikoAuthenticationException:
            return Response({"error": "Failed to fetched data"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class DeviceRunningConfig(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request, id):
        try:
            device = Devices.objects.get(id=id)
            connection = Netmiko(device.hostname,
                                username=device.username,
                                password=device.password, 
                                port=device.port,
                                device_type=device.device_type,
                                timeout=1000,
                                )
            command = connection.send_command("show running-config")
            return Response({"interface": command}, status=status.HTTP_200_OK)
        except NetMikoAuthenticationException:
            return Response({"error": "Failed to fetched data"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        


