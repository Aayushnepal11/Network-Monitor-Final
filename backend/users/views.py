from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import (UserSerializer, LoginSerializer, ProfileSerializer
,PasswordChangeSerializer, SendEmailPasswordResetSerializer, UserResetPasswordSerializer)
from rest_framework import status
from django.contrib.auth import authenticate
from .renderers import UserRenderer
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated, IsAdminUser


def get_tokens_for_user(user):
    """"
        Generate token munally...
    """
    refresh = RefreshToken.for_user(user)

    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }



class UserRegisterView(APIView):
    renderer_classes = [UserRenderer]
    def post(self, request, *args, **kwargs):
        serializer = UserSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        token = get_tokens_for_user(user=user)
        return Response({'token':token ,'message': 'Registration Success'}, status=status.HTTP_201_CREATED)

class UserLoginView(APIView):
    renderer_classes = [UserRenderer]
    def post(self, request, *args, **kwargs):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.data.get('email')
        password = serializer.data.get('password')
        user = authenticate(email=email, password=password)
        token = get_tokens_for_user(user=user)
        if user is not None:
            return Response({'token':token,'message': 'Login Success'}, status=status.HTTP_200_OK)
        else:
            return Response({'erros': {['Email or Password is not valid']}}, status=status.HTTP_404_NOT_FOUND)
    


class UserProfileView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]
    def get(self, request, *args, **kwargs):
        serializer = ProfileSerializer(request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)


class UserPasswordChangeView(APIView):
    renderer_classes=[UserRenderer]
    permission_classes=[IsAuthenticated]
    def post(self, request, *args, **kwargs):
        serializer = PasswordChangeSerializer(data=request.data, context={'user': request.user})
        serializer.is_valid(raise_exception=True)
        return Response({'message': 'Password Changed Successfully'}, status=status.HTTP_200_OK)
        
class SendEmailPasswordResetView(APIView):
    renderer_classes = [UserRenderer]
    def post(self, request, *args, **kwargs):
        serializer=SendEmailPasswordResetSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response({'message': 'Password reset link has been send.Please check your email!'},
                            status=status.HTTP_200_OK)
        

class UserResetPasswordView(APIView):
    renderer_classes=[UserRenderer]
    def post(self, request, uid, token):
        serializer = UserResetPasswordSerializer(data=request.data, context={"uid": uid, "token":token})
        serializer.is_valid(raise_exception=True)
        return Response({'message': 'Password Reset Successfully'}, status=status.HTTP_200_OK)
    

    
