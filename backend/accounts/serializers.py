from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Shop
from django.db import transaction
from django.contrib.auth import authenticate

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


class LoginSerializer(serializers.Serializer):
    phone = serializers.CharField(max_length=20)
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        user = authenticate(
            request=self.context.get("request"),
            username=attrs["phone"],
            password=attrs["password"],
        )

        if user is None:
            raise serializers.ValidationError(
                {
                    "detail": "Invalid username or password",
                }
            )

        attrs["user"] = user
        return attrs


class MeSerializer(serializers.Serializer):
    name = serializers.CharField(source="first_name", max_length=150)
    phone = serializers.CharField(source="username", max_length=20)
    shop_name = serializers.CharField(source="shop.name", max_length=150)

    def validate_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError("Name is required.")

        return value

    def validate_shop_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError("Shop name is required.")

        return value

    def validate_phone(self, value):
        if not value.isdigit():
            raise serializers.ValidationError("Phone number must contain only digits.")

        if len(value) != 10:
            raise serializers.ValidationError("Phone number must be exactly 10 digits.")

        users = User.objects.filter(username=value)

        if self.instance:
            users = users.exclude(pk=self.instance.pk)

        if users.exists():
            raise serializers.ValidationError(
                "This phone number is already registered."
            )

        return value

    def update(self, instance, validated_data):
        # Update user details
        instance.first_name = validated_data.get("first_name", instance.first_name)
        instance.username = validated_data.get("username", instance.username)
        instance.save()

        # Update shop name
        shop_data = validated_data.get("shop", {})

        if "name" in shop_data:
            instance.shop.name = shop_data["name"]
            instance.shop.save()

        return instance
