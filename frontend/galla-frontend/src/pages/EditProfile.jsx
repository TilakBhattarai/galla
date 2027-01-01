import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { meQuery } from "../queries/me";
import { updateMe } from "../services/auth";
import { handleAPIError } from "../utils/apiError";

const getFieldError = (err) => (Array.isArray(err) ? err[0] : err || "");

function EditProfile() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data: me, isPending } = useQuery(meQuery);

    const [name, setName] = useState(me?.name || "");
    const [shopName, setShopName] = useState(me?.shop_name || "");
    const [phone, setPhone] = useState(me?.phone || "");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!me) return;
        setName(me.name || "");
        setShopName(me.shop_name || "");
        setPhone(me.phone || "");
    }, [me]);

    const mutation = useMutation({
        mutationFn: (payload) => updateMe(payload),
        onSuccess: (response) => {
            queryClient.setQueryData(meQuery.queryKey, response.data);
            queryClient.invalidateQueries({ queryKey: meQuery.queryKey });
            navigate("/profile");
        },
        onError: (error) => {
            setErrors(handleAPIError(error));
        },
    });

    const isSaving = mutation.isPending;

    const handleCancel = () => {
        if (isSaving) return;
        navigate("/profile");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrors({});

        mutation.mutate({
            name: name.trim(),
            shop_name: shopName.trim(),
            phone,
        });
    };

    const inputClass =
        "h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none focus:border-[#0B3B1E] focus:ring-1 focus:ring-[#0B3B1E] disabled:bg-gray-100";

    const isInvalid =
        !name.trim() ||
        !shopName.trim() ||
        !/^\d{10}$/.test(phone);

    if (isPending) {
        return <p className="p-4 text-sm text-gray-600">Loading...</p>;
    }

    const nameError = getFieldError(errors.name);
    const shopNameError = getFieldError(errors.shop_name);
    const phoneError = getFieldError(errors.phone);
    const generalError = getFieldError(errors.general);

    return (
        <div className="min-h-dvh bg-[#F7FAF6]">
            <div className="mx-auto flex min-h-dvh max-w-xl flex-col lg:max-w-2xl">
                {/* Header */}
                <header className="flex shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
                    <button
                        type="button"
                        aria-label="Back to profile"
                        onClick={handleCancel}
                        disabled={isSaving}
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-800 hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <ArrowLeft size={20} strokeWidth={1.75} />
                    </button>

                    <h1 className="text-base font-semibold text-gray-900">
                        Edit profile
                    </h1>
                </header>

                {/* Form */}
                <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
                    <form
                        id="edit-profile"
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >
                        {/* Name */}
                        <div>
                            <label
                                htmlFor="profile-name"
                                className="mb-2 block text-sm font-medium text-gray-800"
                            >
                                Name
                            </label>

                            <input
                                id="profile-name"
                                type="text"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);
                                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                                }}
                                placeholder="Enter your name"
                                maxLength={100}
                                required
                                disabled={isSaving}
                                className={inputClass}
                            />
                            {nameError && (
                                <p className="mt-1 text-xs text-red-600">{nameError}</p>
                            )}
                        </div>

                        {/* Shop Name */}
                        <div>
                            <label
                                htmlFor="profile-shop-name"
                                className="mb-2 block text-sm font-medium text-gray-800"
                            >
                                Shop name
                            </label>

                            <input
                                id="profile-shop-name"
                                type="text"
                                value={shopName}
                                onChange={(e) => {
                                    setShopName(e.target.value);
                                    if (errors.shop_name) setErrors((p) => ({ ...p, shop_name: undefined }));
                                }}
                                placeholder="Enter shop name"
                                maxLength={100}
                                required
                                disabled={isSaving}
                                className={inputClass}
                            />
                            {shopNameError && (
                                <p className="mt-1 text-xs text-red-600">{shopNameError}</p>
                            )}
                        </div>

                        {/* Phone */}
                        <div>
                            <label
                                htmlFor="profile-phone"
                                className="mb-2 block text-sm font-medium text-gray-800"
                            >
                                Phone
                            </label>

                            <div className="flex h-11 overflow-hidden rounded-md border border-gray-300 bg-white focus-within:border-[#0B3B1E] focus-within:ring-1 focus-within:ring-[#0B3B1E]">
                                <span className="flex items-center border-r border-gray-300 bg-gray-100 px-3 text-sm text-gray-700">
                                    +977
                                </span>

                                <input
                                    id="profile-phone"
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => {
                                        setPhone(
                                            e.target.value
                                                .replace(/\D/g, "")
                                                .slice(0, 10)
                                        );
                                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                                    }}
                                    placeholder="98XXXXXXXX"
                                    required
                                    disabled={isSaving}
                                    className="w-full px-3 text-sm outline-none"
                                />
                            </div>
                            {phoneError && (
                                <p className="mt-1 text-xs text-red-600">{phoneError}</p>
                            )}
                        </div>

                        {generalError && (
                            <p className="text-sm text-red-600">{generalError}</p>
                        )}
                    </form>
                </main>

                {/* Bottom Buttons */}
                <footer className="sticky bottom-0 border-t border-gray-200 bg-[#F7FAF6] px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6 lg:px-8">
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={isSaving}
                            className="h-11 flex-1 cursor-pointer rounded-md border border-gray-300 bg-white text-sm font-semibold text-gray-800 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            form="edit-profile"
                            disabled={isSaving || isInvalid}
                            className="h-11 flex-1 cursor-pointer rounded-md bg-[#043B1C] text-sm font-semibold text-white transition-colors hover:bg-[#06502A] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
                        >
                            {isSaving ? "Saving..." : "Save changes"}
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
}

export default EditProfile;
