// components/ConfirmModal.jsx
import { useEffect, useState } from "react";
import Loading from "../components/Loading";

function ConfirmModal({
    open,
    title,
    message,
    confirmText = "Confirm",
    onConfirm,
    onCancel,
}) {
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState("");

    const handleConfirm = async () => {
        setLoading(true);
        setErrors("");

        try {
            await onConfirm();
        } catch (error) {
            setErrors(error?.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === "Escape") onCancel();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onCancel]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
            onClick={onCancel}
        >
            <div
                className="w-full max-w-sm rounded-xl bg-white p-6"
                onClick={(e) => e.stopPropagation()}
            >
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm text-gray-600">{message}</p>

                <div className="mt-6 flex gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="h-11 flex-1 cursor-pointer rounded-md border border-gray-300 text-sm font-semibold text-gray-800"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        disabled={loading}
                        onClick={handleConfirm}
                        className="h-11 flex-1 cursor-pointer rounded-md bg-[#043B1C] text-sm font-bold text-white"
                    >
                        {loading ? <Loading size="sm" /> : confirmText}
                    </button>
                </div>
                {errors && (
                    <p className="mt-3 text-sm text-red-600">{errors}</p>
                )}
            </div>
        </div>
    );
}

export default ConfirmModal