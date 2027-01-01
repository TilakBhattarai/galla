from .models import Customer
from rest_framework import serializers
from decimal import Decimal


class CustomerSerializer(serializers.ModelSerializer):
    balance = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True,
        default=Decimal("0.00"),
    )

    class Meta:
        model = Customer
        fields = ["id", "name", "balance", "phone", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_phone(self, value):
        if not value:
            return value

        request = self.context["request"]

        qs = Customer.objects.filter(owner=request.user, phone=value)
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)

        if qs.exists():
            raise serializers.ValidationError("Phone number is already registered.")

        return value
