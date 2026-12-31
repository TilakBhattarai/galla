from django.urls import path
from .views import CustomerTransactionListAPIView, CustomerPaymentCreateAPIView

urlpatterns = [
    path(
        "customers/<int:customer_id>/transactions/",
        CustomerTransactionListAPIView.as_view(),
        name="customer-transactions",
    ),
    path(
        "customers/<int:customer_id>/payments/",
        CustomerPaymentCreateAPIView.as_view(),
        name="customer-payments",
    ),
]
