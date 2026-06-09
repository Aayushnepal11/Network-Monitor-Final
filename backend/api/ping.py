import subprocess
import json

def ping_host(host):
    try:
        results = subprocess.run(["ping", "-c4", host],
                                 capture_output=True, text=True, check=True)
        lines = results.stdout.split("\n")
        # pprint(lines)
        stats_line = lines[-2]
        stats = stats_line.split("=")[-1].strip().split(' ')
        min, avg, max, mdev = map(float, stats[0].split('/'))
        ping_dict = {
            'min': min,
            'avg': avg,
            'max': max,
            'mdev': mdev
        }
        json_data = json.dumps(ping_dict, indent=2)
        return json_data
    except subprocess.CalledProcessError as e:
        message  = f"{e.returncode}\n{e.stderr}"
        error_data = {
            'error': True,
            'message': message.split("/"),

        }
        json_data = json.dumps(error_data, indent=2)
        return json_data
    


