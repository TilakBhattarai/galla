
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, CheckCircle2 } from "lucide-react";
import Loading from "../components/Loading";
import { handleAPIError } from "../utils/apiError";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const { login, logoutMessage, clearLogoutMessage } = useAuth();

    const successMessage = location.state?.successMessage;
    const message = successMessage || logoutMessage;

    useEffect(() => {
        if (!successMessage) return;

        const timer = setTimeout(() => {
            navigate("/login", { replace: true, state: null });
        }, 4000);

        return () => clearTimeout(timer);
    }, [successMessage, navigate]);

    useEffect(() => {
        if (!logoutMessage) return;

        const timer = setTimeout(clearLogoutMessage, 4000);

        return () => clearTimeout(timer);
    }, [logoutMessage, clearLogoutMessage]);

    const handleLogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setErrors({});

        try {
            await login({
                phone,
                password,
            });

            navigate("/dashboard");

        } catch (error) {
            setErrors(handleAPIError(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fafaf8] px-4 py-8 sm:px-5 sm:py-16">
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
                <div className="mb-7 sm:mb-10">
                    <h2 className="text-[28px] font-bold tracking-tight text-[#172019] sm:text-[42px]">
                        Welcome back
                    </h2>

                    <p className="mt-1.5 text-base text-[#515b53] sm:mt-2 sm:text-[22px]">
                        Log in to manage your business.
                    </p>
                </div>

                {/* Success Message */}
                {message && (
                    <div
                        role="status"
                        className="mb-5 flex items-start gap-2.5 rounded-lg border border-[#c9e5d1] bg-[#eff8f1] px-3.5 py-3 sm:mb-7 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3.5"
                    >
                        <CheckCircle2
                            size={20}
                            className="mt-0.5 shrink-0 text-[#16733b]"
                        />

                        <p className="text-sm font-medium leading-5 text-[#176337]">
                            {message}
                        </p>
                    </div>
                )}

                {/* Login Form */}
                <form
                    onSubmit={handleLogin}
                    className="space-y-5 sm:space-y-7"
                >
                    {/* General Error */}
                    {(errors.non_field_errors?.[0] || errors.general) && (
                        <div
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {errors.non_field_errors?.[0] || errors.general}
                        </div>
                    )}

                    {/* Phone Number */}
                    <div>
                        <label
                            htmlFor="phone"
                            className="mb-2 block text-sm font-semibold text-[#172019] sm:text-lg"
                        >
                            Phone number
                        </label>

                        <div className="flex h-14 overflow-hidden rounded-lg border border-[#c9cec8] bg-white transition focus-within:border-[#00532c] focus-within:ring-2 focus-within:ring-[#00532c]/10 sm:h-[72px] sm:rounded-xl">
                            <div className="flex shrink-0 items-center border-r border-[#c9cec8] bg-[#f3f4f1] px-4 text-sm font-medium text-[#303a32] sm:px-5 sm:text-lg">
                                +977
                            </div>

                            <input
                                id="phone"
                                type="tel"
                                inputMode="numeric"
                                autoComplete="tel-national"
                                placeholder="98XXXXXXXX"
                                value={phone}
                                onChange={(e) =>
                                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                                }
                                maxLength={10}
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

                        <div className="flex h-14 items-center rounded-lg border border-[#c9cec8] bg-white px-4 transition focus-within:border-[#00532c] focus-within:ring-2 focus-within:ring-[#00532c]/10 sm:h-[72px] sm:rounded-xl sm:px-5">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                aria-invalid={!!errors.password}
                                className="min-w-0 flex-1 bg-transparent text-base text-[#172019] outline-none placeholder:text-[#999f99] sm:text-lg"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="ml-3 shrink-0 cursor-pointer text-[#465149] transition hover:text-[#00532c]"
                            >
                                {showPassword ? (
                                    <EyeOff size={21} strokeWidth={1.8} />
                                ) : (
                                    <Eye size={21} strokeWidth={1.8} />
                                )}
                            </button>
                        </div>

                        {errors.password && (
                            <p className="mt-1.5 text-sm text-red-600">
                                {errors.password.join(" ")}
                            </p>
                        )}
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex h-14 w-full cursor-pointer items-center justify-center rounded-lg bg-[#004b29] text-base font-semibold text-white transition-colors hover:bg-[#003d21] active:bg-[#00351d] disabled:cursor-not-allowed disabled:opacity-60 sm:h-[78px] sm:rounded-xl sm:text-lg"
                    >
                        {loading ? <Loading size="sm" /> : "Log in"}
                    </button>
                </form>

                {/* Register Link */}
                <div className="mt-7 border-t border-[#d9ddd7] pt-5 sm:mt-9">
                    <p className="text-center text-sm text-[#515b53] sm:text-xl">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="ml-1 font-semibold text-[#004b29] transition-colors hover:text-[#006438] hover:underline"
                        >
                            Create account
                        </Link>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Login;
