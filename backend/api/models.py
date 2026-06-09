from django.db import models

class Host_db(models.Model):
    host_name = models.CharField(max_length=50)
    url = models.CharField(max_length=200)

    def __str__(self):
        return self.host_name
    
