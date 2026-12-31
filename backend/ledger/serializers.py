from decimal import Decimal
from rest_framework import serializers
from .models import Transaction


class TransactionSerializer(serializers.ModelSerializer):
    running_balance = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True,
    )

    class Meta:
        model = Transaction
        fields = [
            "id",
            "date",
            "amount",
            "transaction_type",
            "description",
            "due_date",
            "created_at",
            "running_balance",
            "deleted_at",
        ]
        read_only_fields = [
            "id",
            "date",
            "transaction_type",
            "created_at",
            "running_balance",
            "deleted_at",
        ]

    def validate_amount(self, value):
        if value <= Decimal("0"):
            raise serializers.ValidationError("Amount must be greater than 0.")
        return value
