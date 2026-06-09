from django.core.mail import EmailMessage
import os

class Util:
    @staticmethod
    def send_mail(data):
        email = EmailMessage(
            subject=data['subject'],
            body=data['body'],
            from_email='neymarnepal82@gmail.com',
            to=[data['to_email']]
        )
        email.send()