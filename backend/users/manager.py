from django.contrib.auth.models import BaseUserManager
from django.utils.translation import gettext_lazy as _


class CustomManager(BaseUserManager):
    def create_user(self, firstName, lastName, email,phone, password=None, password2=None):
        """ Creating the Normal User """
        if not email:
            raise ValueError(_("Email is required"))
        user = self.model(
            firstName=firstName,
            lastName=lastName,
            email = self.normalize_email(email=email),
            phone=phone,
        )

        user.set_password(password)
        
        user.save(using=self._db)
        return user
    
    def create_superuser(self, firstName, lastName, email, phone, password=None, passsword2=None):
        """
            Function to create the superuser including firstName,
            lastName, email and phone,
        """
        user = self.create_user(
            firstName=firstName,
            lastName=lastName,
            email=email,
            phone=phone,
            password=password
        )
        user.is_admin = True
        user.save(using=self._db)
        return user