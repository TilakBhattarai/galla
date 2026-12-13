from django.conf import settings
from rest_framework import serializers


class RegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = (settings.AUTH_USER_MODEL,)
        fields = [""]
