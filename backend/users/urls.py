from django.urls import path
from .views import *

urlpatterns = [
    path('register/', UserRegisterView.as_view() , name='login'),
    path('login/', UserLoginView.as_view() , name='login'),
    path('profile/', UserProfileView.as_view() , name='profile'),
    path('changepassword/', UserPasswordChangeView.as_view() , name='changepassword'),
    path('send-reset-password-email/', SendEmailPasswordResetView.as_view() , name='send-reset-password-email'),
    path('reset-password/<uid>/<token>', UserResetPasswordView.as_view() , name='reset-password'),
]
