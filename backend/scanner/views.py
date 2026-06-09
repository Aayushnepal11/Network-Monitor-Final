from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
import nmap
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status

@method_decorator(csrf_exempt, name='dispatch')
class ScanHostView(APIView):
    def post(self, request, *args, **kwargs):
        try:
            if 'host' not in request.data:
                return Response({'error': 'Missing host parameter'}, status=status.HTTP_400_BAD_REQUEST)

            host = request.data['host']


            nm = nmap.PortScanner()
            nm.scan(host, arguments='-p 1-1024') 

            # Get the scan results
            scan_results = []
            for scanned_host in nm.all_hosts():
                result = {
                    'host': scanned_host,
                    'hostname': nm[scanned_host].hostname(),
                    'state': nm[scanned_host].state(),
                }

                if 'tcp' in nm[scanned_host]:
                    result['open_ports'] = list(nm[scanned_host]['tcp'].keys())
                else:
                    result['open_ports'] = []

                scan_results.append(result)

            scan_output_str = ''
            for result in scan_results:
                scan_output_str += f"Host: {result['host']}, "
                scan_output_str += f"Hostname: {result['hostname']}, "
                scan_output_str += f"State: {result['state']}, "
                scan_output_str += f"Open Ports: {', '.join(map(str, result['open_ports']))}\n"

            print(scan_output_str)  

            return Response({'scan_results': scan_results, 'scan_output_str': scan_output_str}, status=status.HTTP_200_OK)
        except Exception as e:
            print(f"Error in ScanHostView: {e}")
            return Response({'error': 'Internal server error'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
        
