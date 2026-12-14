from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Shop
from django.db import transaction

from django.core.exceptions import ValidationError as DjangoValidationError
from django.contrib.auth.password_validation import (
    validate_password as django_validate_password,
)

User = get_user_model()


class RegistrationSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150, write_only=True)
    shop_name = serializers.CharField(max_length=150, write_only=True)
    phone = serializers.CharField(max_length=20, write_only=True)
    password = serializers.CharField(min_length=8, write_only=True)

    def validate_phone(self, value):

        if not value.isdigit():
            raise serializers.ValidationError("Phone number must contain only digits.")

        if len(value) != 10:
            raise serializers.ValidationError("Phone number must be exactly 10 digits.")

        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                "This phone number is already registered."
            )

        return value

    def validate_password(self, value):
        try:
            django_validate_password(value)
        except DjangoValidationError as e:
            raise serializers.ValidationError(e.messages)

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
