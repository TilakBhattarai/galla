import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query"; //
import { createCustomer, updateCustomer } from "../services/auth";
import { customersQuery } from "../queries/customers";
import { handleAPIError } from "../utils/apiError";
import Loading from "./Loading";

const getFieldError = (err) => (Array.isArray(err) ? err[0] : err || ""); //

function AddEditCustomerModal({ open, onClose, title, desc, customer }) {
    const isEdit = Boolean(customer);
    const [name, setName] = useState(customer?.name || "");
    const [phone, setPhone] = useState(customer?.phone || "");
    const [errors, setErrors] = useState({});

    const queryClient = useQueryClient();

    useEffect(() => {
        if (!open) return;
        setName(customer?.name || "");
        setPhone(customer?.phone || "");
        setErrors({});
    }, [open, customer]);

    const mutation = useMutation({
        mutationFn: (payload) =>
            isEdit ? updateCustomer(customer.id, payload) : createCustomer(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: customersQuery.queryKey });
            if (isEdit) {
                queryClient.invalidateQueries({
                    queryKey: ["customer-transactions", String(customer.id)],
                });
            }
            setName("");
            setPhone("");
            setErrors({});
            onClose();
        },
        onError: (error) => {
            setErrors(handleAPIError(error));
        },
    });

    const isSaving = mutation.isPending;

    const handleClose = () => {
        if (isSaving) return;
        setName("");
        setPhone("");
        setErrors({});
        mutation.reset();
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedName = name.trim();
        const trimmedPhone = phone.trim();

        if (!trimmedName) {
            setErrors({ name: "Customer name is required." });
            return;
        }

        setErrors({});
        mutation.mutate({
            name: trimmedName,
            phone: trimmedPhone,
        });
    };

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === "Escape" && !isSaving) {
                setName("");
                setPhone("");
                setErrors({});
                mutation.reset();
                onClose();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, isSaving, onClose, mutation]);

    if (!open) return null;

    const nameError = getFieldError(errors.name);
    const phoneError = getFieldError(errors.phone);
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
                <h3 className="text-lg font-semibold text-gray-900">
                    {title || (isEdit ? "Edit Customer" : "Add Customer")}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                    {desc ||
                        (isEdit
                            ? "Update customer details."
                            : "Enter customer details to add them to your list.")}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                    <div>
                        <label
                            htmlFor="customer-name"
                            className="mb-1 block text-sm font-medium text-gray-800"
                        >
                            Name <span className="text-red-600">*</span>
                        </label>
                        <input
                            id="customer-name"
                            type="text"
                            maxLength={100}
                            disabled={isSaving}
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                if (errors.name) {
                                    setErrors((prev) => ({ ...prev, name: undefined }));
                                }
                            }}
                            placeholder="e.g. Ram Sharma"
                            className="h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 placeholder-gray-500 outline-none focus:border-[#0B3B1E] focus:ring-1 focus:ring-[#0B3B1E] disabled:bg-gray-100"
                        />
                        {nameError && (
                            <p className="mt-1 text-xs text-red-600">{nameError}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="customer-phone"
                            className="mb-1 block text-sm font-medium text-gray-800"
                        >
                            Phone <span className="text-xs font-normal text-gray-500">(optional)</span>
                        </label>
                        <input
                            id="customer-phone"
                            type="tel"
                            maxLength={10}
                            disabled={isSaving}
                            value={phone}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, "");
                                setPhone(value);
                                if (errors.phone) {
                                    setErrors((prev) => ({ ...prev, phone: undefined }));
                                }
                            }}
                            placeholder="e.g. 98XXXXXXXX"
                            className="h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 placeholder-gray-500 outline-none focus:border-[#0B3B1E] focus:ring-1 focus:ring-[#0B3B1E] disabled:bg-gray-100"
                        />
                        {phoneError && (
                            <p className="mt-1 text-xs text-red-600">{phoneError}</p>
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
                            disabled={isSaving || !name.trim()}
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

export default AddEditCustomerModal;
