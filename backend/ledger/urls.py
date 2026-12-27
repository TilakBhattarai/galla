from django.urls import path
from .views import CustomerTransactionListAPIView

urlpatterns = [
    path(
        "customers/<int:customer_id>/transactions/",
        CustomerTransactionListAPIView.as_view(),
        name="customer-transactions",
    ),
]
