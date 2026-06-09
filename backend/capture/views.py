from django.http import JsonResponse
from rest_framework.views import APIView
from pyshark import LiveCapture

class PacketCaptureView(APIView):
    def get(self, request):
        try:
            capture = LiveCapture(interface='eth0')
            packets = [str(packet) for packet in capture.sniff(packet_count=10)]

            return JsonResponse({"message": "Packets captured successfully", "packets": packets})
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)
