from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Shop
from django.db import transaction

User = get_user_model()


class RegistrationSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150, write_only=True)
    shop_name = serializers.CharField(max_length=150, write_only=True)
    phone = serializers.CharField(max_length=20, write_only=True)
    password = serializers.CharField(min_length=8, write_only=True)

    def validate_phone(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                "This phone number is already registered."
            )

        return value

    def create(self, validated_data):
        with transaction.atomic():

            user = User.objects.create_user(
                username=validated_data["phone"],
                first_name=validated_data["name"],
                password=validated_data["password"],
            )

            shop = Shop.objects.create(
                owner=user,
                name=validated_data["shop_name"],
            )

        return user
