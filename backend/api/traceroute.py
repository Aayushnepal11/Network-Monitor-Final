import subprocess
import json

def trace_route(host):
    try:
        result = subprocess.run(["traceroute", host], capture_output=True, check=True, text=True)
        lines = result.stdout.strip('').split('\n')[:-3]
        command = lines[0].strip('') 
        body = lines[3:]
        data = []
        for line in body:
            if line == '':
                break
            else:
                data.append(line.strip(' ')[1:].strip().strip(' '))
        
        traceroute_data = {
            'command': command,
            'body': data
        }
        json_data = json.dumps(traceroute_data, indent=2)
        return json_data
    except subprocess.CalledProcessError as e:
        exception_data = {
            'error': True,
            'message': e,
        }
        json_data = json.dumps(exception_data, indent=2)
        return json_data


