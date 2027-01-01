import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addPayment } from "../services/auth";
import { customersQuery } from "../queries/customers";
import { handleAPIError } from "../utils/apiError";
import Loading from "./Loading";

const getFieldError = (err) => (Array.isArray(err) ? err[0] : err || "");

export default function AddPaymentModal({ open, customerId, balance = 0, onClose }) {
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [errors, setErrors] = useState({});

    const queryClient = useQueryClient();

    const resetForm = () => {
        setAmount("");
        setDescription("");
        setErrors({});
    };

    const mutation = useMutation({
        mutationFn: (payload) => addPayment(customerId, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["customer-transactions", String(customerId)],
            });
            queryClient.invalidateQueries({
                queryKey: customersQuery.queryKey,
            });
            resetForm();
            onClose();
        },
        onError: (error) => {
            setErrors(handleAPIError(error));
        },
    });

    const isSaving = mutation.isPending;

    const handleClose = () => {
        if (isSaving) return;
        resetForm();
        mutation.reset();
        onClose();
    };

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === "Escape" && !isSaving) {
                resetForm();
                mutation.reset();
                onClose();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, isSaving, onClose, mutation]);

    if (!open) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        const value = Number(amount);
        if (!amount.trim() || Number.isNaN(value) || value <= 0) {
            setErrors({ amount: "Amount must be greater than 0." });
            return;
        }

        if (value > balance) {
            setErrors({
                amount: `Payment cannot exceed current balance (Rs. ${Number(balance).toLocaleString("en-IN")}).`,
            });
            return;
        }

        setErrors({});
        mutation.mutate({
            amount: value.toFixed(2),
            description: description.trim(),
        });
    };

    const amountError = getFieldError(errors.amount);
    const descriptionError = getFieldError(errors.description);
    const generalError = getFieldError(errors.general);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
            onClick={handleClose}
        >
            <div
                className="w-full max-w-sm rounded-xl bg-white p-6"
                onClick={(e) => e.stopPropagation()}
            >
                <h3 className="text-lg font-semibold text-gray-900">Add Payment</h3>
                <p className="mt-1 text-sm text-gray-600">
                    Current balance: Rs. {Number(balance || 0).toLocaleString("en-IN")}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                    <div>
                        <label
                            htmlFor="payment-amount"
                            className="mb-1 block text-sm font-medium text-gray-800"
                        >
                            Amount (Rs.) <span className="text-red-600">*</span>
                        </label>
                        <input
                            id="payment-amount"
                            type="number"
                            inputMode="decimal"
                            min="0.01"
                            step="0.01"
                            disabled={isSaving}
                            value={amount}
                            onChange={(e) => {
                                setAmount(e.target.value);
                                if (errors.amount) {
                                    setErrors((prev) => ({ ...prev, amount: undefined }));
                                }
                            }}
                            placeholder="e.g. 500"
                            className="h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 placeholder-gray-500 outline-none focus:border-[#0B3B1E] focus:ring-1 focus:ring-[#0B3B1E] disabled:bg-gray-100"
                        />
                        {amountError && (
                            <p className="mt-1 text-xs text-red-600">{amountError}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="payment-description"
                            className="mb-1 block text-sm font-medium text-gray-800"
                        >
                            Description{" "}
                            <span className="text-xs font-normal text-gray-500">(optional)</span>
                        </label>
                        <input
                            id="payment-description"
                            type="text"
                            maxLength={200}
                            disabled={isSaving}
                            value={description}
                            onChange={(e) => {
                                setDescription(e.target.value);
                                if (errors.description) {
                                    setErrors((prev) => ({ ...prev, description: undefined }));
                                }
                            }}
                            placeholder="e.g. Cash received"
                            className="h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 placeholder-gray-500 outline-none focus:border-[#0B3B1E] focus:ring-1 focus:ring-[#0B3B1E] disabled:bg-gray-100"
                        />
                        {descriptionError && (
                            <p className="mt-1 text-xs text-red-600">{descriptionError}</p>
                        )}
                    </div>

                    {generalError && (
                        <p className="text-sm text-red-600">{generalError}</p>
                    )}

                    <div className="mt-6 flex gap-3">
                        <button
                            type="button"
                            disabled={isSaving}
                            onClick={handleClose}
                            className="h-11 flex-1 cursor-pointer rounded-md border border-gray-300 text-sm font-semibold text-gray-800 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving || !amount.trim()}
                            className="flex h-11 flex-1 cursor-pointer items-center justify-center rounded-md bg-[#043B1C] text-sm font-bold text-white transition-colors hover:bg-[#06502A] active:bg-[#032D15] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 disabled:hover:bg-gray-200 disabled:active:bg-gray-200"
                        >
                            {isSaving ? <Loading size="sm" /> : "Save"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
