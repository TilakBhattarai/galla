from rest_framework.generics import CreateAPIView, RetrieveUpdateAPIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from .serializers import RegistrationSerializer, LoginSerializer
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
from rest_framework_simplejwt.exceptions import TokenError
from .serializers import MeSerializer


class RegisterView(CreateAPIView):
    permission_classes = [AllowAny]
    serializer_class = RegistrationSerializer
    throttle_scope = "register"


class LoginView(APIView):
    permission_classes = [AllowAny]
    throttle_scope = "login"

    def post(self, request):
        serializer = LoginSerializer(
            data=request.data,
            context={"request": request},
        )

        serializer.is_valid(raise_exception=True)

        user = serializer.validated_data["user"]

        refresh = RefreshToken.for_user(user)

        access_token = str(refresh.access_token)
        refresh_token = str(refresh)

        # Send the access token to the frontend with HTTP 200 (OK) status.
        response = Response(
            {"access": access_token},
            status=status.HTTP_200_OK,
        )

        # Refresh token in cookies
        response.set_cookie(
            key="refresh_token",
            value=refresh_token,
            max_age=7 * 24 * 60 * 60,  # Life span of a cookie
            samesite="Lax",  # Prevents cookies from being sent with most cross-site requests (CSRF protection).
            secure=not settings.DEBUG,
            httponly=True,  # Prevents Javascript from reading the cookie
            path="/api/auth/",  # Cookie is sent only to URLs starting with /api/auth/.
        )

        return response


# When the access token expires, the fronend calls this endpoint
class RefreshView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        refresh_token = request.COOKIES.get("refresh_token")

        # Checks if no refresh token
        if not refresh_token:
            return Response(
                {
                    "detail": "Refresh token missing.",
                },
                status=status.HTTP_401_UNAUTHORIZED,
            )
        try:
            refresh = RefreshToken(refresh_token)
            access_token = str(refresh.access_token)

            return Response(
                {
                    "access": access_token,
                },
                status=status.HTTP_200_OK,
            )
        # Checks whether the refresh token is valid or expired
        except TokenError:
            response = Response(
                {"detail": "Invalid or expired token"},
                status=status.HTTP_401_UNAUTHORIZED,
            )

            # If expired, delete the cookie

            response.delete_cookie(
                key="refresh_token", path="/api/auth/", samesite="Lax"
            )

            return response


class LogoutView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        refresh_token = request.COOKIES.get("refresh_token")

        if refresh_token:
            try:
                RefreshToken(
                    refresh_token
                ).blacklist()  # Blacklist refresh token to prevent reuse
            except TokenError:
                pass

        response = Response(
            {"detail": "Logged out successfully"},
            status=status.HTTP_200_OK,
        )

        response.delete_cookie(
            key="refresh_token",
            samesite="Lax",
            path="/api/auth/",
        )

        return response


class MeView(RetrieveUpdateAPIView):
    serializer_class = MeSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user
