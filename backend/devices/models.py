from django.db import models
from users.models import User

# Create your models here.
class Devices(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    device_name = models.CharField(max_length=120)
    hostname = models.CharField(max_length=100)
    username = models.CharField(max_length=120)
    password = models.CharField(max_length=120)
    port = models.IntegerField()
    device_type = models.CharField(max_length=50)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.hostname


