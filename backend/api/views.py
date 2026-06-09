from rest_framework.views import APIView
from rest_framework import status
from rest_framework import response
import ipaddress
import time
import socket
import whois
from .models import Host_db
from .ping import ping_host
from .traceroute import trace_route
import random
from .password_generator import password_generator


class ScannerAPIView(APIView):
    """
        Basic Network Scan View
    """

    def post(self, request, *args, **kwargs):
        ip_address = request.data.get('ip')

        try:
            ipaddress.IPv4Address(ip_address)
        except ipaddress.AddressValueError:
            message = {"error": f"{ip_address} does not seem to be a valid IpV4 address!"}
            return response.Response(message, status=status.HTTP_400_BAD_REQUEST)
        
        start_time = time.time()
        well_known_ports = [22, 80, 443, 53, 25]
        open_ports = []
        closed_ports = []
        
        for port in well_known_ports:
            print(f"Scanning port: {port}")
            connection = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            result = connection.connect_ex((ip_address, port))

            if result == 0:
                open_ports.append(port)
            else:
                closed_ports.append(port)
            
        return response.Response({'report':{
            'ip-address': ip_address,
            'open_ports': open_ports,
            'closed_ports': closed_ports,    
            'time': (time.time() - start_time) * 1000
        }}, status=status.HTTP_200_OK)


class WhoIsAPIView(APIView):
    """
        Display the information related to any domain such as google.com, 
        facebook.com, etc.
    """

    def post(self, request, *args, **kwargs):
        url = request.data.get('url')
        data = whois.whois(url)
        return response.Response(data,status=status.HTTP_200_OK)


class PingAPIView(APIView):
    """
        Check the host availability
    """
    def get(self, request, *args, **kwargs):
        hosts = Host_db.objects.all()
        ping_dict = {}
        for host in hosts:
            result = ping_host(host=host.url)
            print(result)
            ping_dict[host.host_name] = result
        return response.Response({'ping_results': ping_dict}, status=status.HTTP_200_OK)

class TracerouteAPIView(APIView):
    """
        Check you hops.
    """
    def get(self, request, *args, **kwargs):
        hosts = Host_db.objects.all()
        random_host = random.choice(hosts)
        traceroute_data = trace_route(random_host.url)
        return response.Response({'traceroute_data': traceroute_data}, status=status.HTTP_200_OK)

class PasswordGenerator(APIView):
    """
        Generate the random password
    """
    def get(self, request, *args, **kwargs):
        password = password_generator()
        return response.Response({'data': password}, status=status.HTTP_200_OK)