import numpy as np
from django.http import JsonResponse
from rest_framework.views import APIView
from rest_framework import status

class ServiceMonitoringView(APIView):
    def __init__(self):
        super().__init__()
        self.services = {
            1: {"name": "HTTP google", "type": "https", "target": "https://www.google.com", "state": "healthy"},
            2: {"name": "HTTP davidbombal", "type": "https", "target": "http://www.davidbombal.com", "state": "healthy"},
            3:  {"name": "HTTP BBC", "type": "https", "target": "https://bbc.com/news", "state": "unhealthy"},
            4: {"name": "HTTP Tallac", "type": "https", "target": "https://www.tallac.com", "state": "unhealthy"},
            5: {"name": "DNS via google", "type": "dns", "target": "8.8.8.8", "data": "www.google.com", "state": "healthy"},
            6: {"name": "DNS via google 2", "type": "dns", "target": "8.8.4.4", "data": "www.google.com", "state": "healthy"},
            7: {"name": "DNS via OpenDNS", "type": "dns", "target": "208.67.222.222", "data": "news.google.com", "state": "uhealthy"},
            8: {"name": "NTP us.pool.ntp.org", "type": "ntp", "target": "us.pool.ntp.org", "state": "healthy"}    
        }

        
        self.actions = ["increase_monitoring", "send_alert"]

        
        self.q_table = np.zeros((len(self.services), len(self.actions)))

       
        self.learning_rate = 0.1
        self.discount_factor = 0.9
        self.epsilon = 0.1

    def get_state(self, service_id):
        return 0 if self.services[service_id]["state"] == "healthy" else 1  # Map states to integers

    def choose_action(self, state):
        if np.random.rand() < self.epsilon:
            return np.random.choice(self.actions)
        else:
            return self.actions[np.argmax(self.q_table[state])]

    def update_q_table(self, state, action, reward, next_state):
        current_value = self.q_table[state][self.actions.index(action)]
        max_future_value = np.max(self.q_table[next_state])
        new_value = current_value + self.learning_rate * (reward + self.discount_factor * max_future_value - current_value)
        self.q_table[state][self.actions.index(action)] = new_value

    def monitor_service(self, service_id):
        state = self.get_state(service_id)
        action = self.choose_action(state)

        reward = np.random.uniform(0, 1)

        next_state = state

        self.update_q_table(state, action, reward, next_state)

        # Convert numpy.int64 values to Python's built-in int
        service_id = int(service_id)
        reward = float(reward)

        return JsonResponse({"service_id": service_id, "action": action, "reward": reward}, status=status.HTTP_200_OK)
    


    def get(self, request, *args, **kwargs):
        service_id_to_monitor = np.random.choice(list(self.services.keys()))
        return self.monitor_service(service_id_to_monitor)
