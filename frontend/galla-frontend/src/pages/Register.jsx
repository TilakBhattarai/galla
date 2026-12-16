
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { registerUser } from "../services/auth";
import { handleAPIError } from "../utils/apiError";
import Loading from "../components/Loading";

function Register() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [name, setName] = useState("");
    const [shopName, setShopName] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setErrors({});

        try {
            await registerUser({
                name,
                shop_name: shopName,
                phone,
                password,
            });

            navigate("/login", {
                state: {
                    successMessage:
                        "Account created successfully. Please log in.",
                },
            });

        } catch (error) {
            setErrors(handleAPIError(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#fafaf8] px-4 py-8 sm:px-5 sm:py-12">
            <div className="mx-auto w-full max-w-[640px]">

                {/* Branding */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold leading-tight tracking-tight text-[#172019] sm:text-[30px]">
                        Galla
                    </h1>

                    <p className="mt-0.5 text-sm text-[#515b53] sm:text-xl">
                        Your shop's udharo khata
                    </p>
                </div>

                {/* Heading */}
                <div className="mb-7 sm:mb-9">
                    <h2 className="text-[28px] font-bold tracking-tight text-[#172019] sm:text-[42px]">
                        Create your account
                    </h2>

                    <p className="mt-1.5 text-base text-[#515b53] sm:mt-2 sm:text-[22px]">
                        Get started with Galla and manage your business more easily.
                    </p>
                </div>

                {/* General Error */}
                {errors.general && (
                    <div
                        role="alert"
                        className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                        {errors.general}
                    </div>
                )}

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

                    {/* Name */}
                    <div>
                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-semibold text-[#172019] sm:text-lg"
                        >
                            Your name
                        </label>

                        <input
                            id="name"
                            type="text"
                            name="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoComplete="name"
                            required
                            aria-invalid={!!errors.name}
                            className="h-14 w-full rounded-lg border border-[#c9cec8] bg-white px-4 text-base text-[#172019] outline-none transition focus:border-[#00532c] focus:ring-2 focus:ring-[#00532c]/10 sm:h-[64px] sm:rounded-xl sm:px-5 sm:text-lg"
                        />

                        {errors.name && (
                            <p className="mt-1.5 text-sm text-red-600">
                                {errors.name[0]}
                            </p>
                        )}
                    </div>

                    {/* Shop Name */}
                    <div>
                        <label
                            htmlFor="shop_name"
                            className="mb-2 block text-sm font-semibold text-[#172019] sm:text-lg"
                        >
                            Shop / Business name
                        </label>

                        <input
                            id="shop_name"
                            type="text"
                            name="shop_name"
                            value={shopName}
                            onChange={(e) => setShopName(e.target.value)}
                            autoComplete="organization"
                            required
                            aria-invalid={!!errors.shop_name}
                            className="h-14 w-full rounded-lg border border-[#c9cec8] bg-white px-4 text-base text-[#172019] outline-none transition focus:border-[#00532c] focus:ring-2 focus:ring-[#00532c]/10 sm:h-[64px] sm:rounded-xl sm:px-5 sm:text-lg"
                        />

                        {errors.shop_name && (
                            <p className="mt-1.5 text-sm text-red-600">
                                {errors.shop_name[0]}
                            </p>
                        )}
                    </div>

                    {/* Phone Number */}
                    <div>
                        <label
                            htmlFor="phone"
                            className="mb-2 block text-sm font-semibold text-[#172019] sm:text-lg"
                        >
                            Phone number
                        </label>

                        <div className="flex h-14 w-full overflow-hidden rounded-lg border border-[#c9cec8] bg-white transition focus-within:border-[#00532c] focus-within:ring-2 focus-within:ring-[#00532c]/10 sm:h-[64px] sm:rounded-xl">

                            <div className="flex shrink-0 items-center border-r border-[#c9cec8] bg-[#f3f4f1] px-4 text-sm font-medium text-[#303a32] sm:px-5 sm:text-lg">
                                +977
                            </div>

                            <input
                                id="phone"
                                type="tel"
                                name="phone"
                                value={phone}
                                onChange={(e) =>
                                    setPhone(
                                        e.target.value.replace(/\D/g, "").slice(0, 10)
                                    )
                                }
                                maxLength={10}
                                inputMode="numeric"
                                autoComplete="tel-national"
                                placeholder="98XXXXXXXX"
                                required
                                aria-invalid={!!errors.phone}
                                className="min-w-0 flex-1 bg-transparent px-4 text-base text-[#172019] outline-none placeholder:text-[#999f99] sm:px-5 sm:text-lg"
                            />
                        </div>

                        {errors.phone && (
                            <p className="mt-1.5 text-sm text-red-600">
                                {errors.phone[0]}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-semibold text-[#172019] sm:text-lg"
                        >
                            Password
                        </label>

                        <div className="flex h-14 items-center rounded-lg border border-[#c9cec8] bg-white px-4 transition focus-within:border-[#00532c] focus-within:ring-2 focus-within:ring-[#00532c]/10 sm:h-[64px] sm:rounded-xl sm:px-5">

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                minLength={8}
                                autoComplete="new-password"
                                required
                                aria-invalid={!!errors.password}
                                placeholder="Enter your password"
                                className="min-w-0 flex-1 bg-transparent text-base text-[#172019] outline-none placeholder:text-[#999f99] sm:text-lg"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={
                                    showPassword ? "Hide password" : "Show password"
                                }
                                className="ml-3 shrink-0 text-[#465149] transition hover:text-[#00532c]"
                            >
                                {showPassword ? (
                                    <EyeOff size={21} strokeWidth={1.8} />
                                ) : (
                                    <Eye size={21} strokeWidth={1.8} />
                                )}
                            </button>
                        </div>

                        {errors.password ? (
                            <p className="mt-1.5 text-sm text-red-600">
                                {errors.password.join(" ")}
                            </p>
                        ) : (
                            <p className="mt-1.5 text-xs text-[#737c74]">
                                At least 8 characters
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex h-14 w-full items-center justify-center rounded-lg bg-[#004b29] text-base font-semibold text-white transition-colors hover:bg-[#003d21] active:bg-[#00351d] disabled:cursor-not-allowed disabled:opacity-60 sm:h-[72px] sm:rounded-xl sm:text-lg"
                    >
                        {loading ? (
                            <Loading size="sm" />
                        ) : (
                            "Create account"
                        )}
                    </button>
                </form>

                {/* Login Link */}
                <div className="mt-7 border-t border-[#d9ddd7] pt-5 sm:mt-9">
                    <p className="text-center text-sm text-[#515b53] sm:text-xl">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="ml-1 font-semibold text-[#004b29] transition-colors hover:text-[#006438] hover:underline"
                        >
                            Log in
                        </Link>
                    </p>
                </div>

            </div>
        </main>
    );
}

export default Register;
