import { useState } from "react";
import { registerUser } from "../services/auth";
import { handleAPIError } from "../utils/apiError";
import { Eye, EyeOff } from "lucide-react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom";

function Register() {
    const [showPassword, setShowPassword] = useState(false);

    const [name, setName] = useState("");
    const [shopName, setShopName] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setSuccess("");

        try {
            await registerUser({
                name,
                shop_name: shopName,
                phone,
                password,
            });

            navigate('/login', {
                state: {
                    successMessage: "Account created successfully. Please log in."
                }
            })

        } catch (error) {
            setErrors(handleAPIError(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <p className="text-xl font-bold text-blue-600">Galla</p>

                <h1 className="mt-4 text-2xl font-bold text-gray-900">
                    Create your account
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Get started with Galla and manage your business more easily.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    {success && (
                        <p className="text-sm font-medium text-green-700">{success}</p>
                    )}

                    {errors.general && (
                        <p className="text-sm font-medium text-red-600">{errors.general}</p>
                    )}
                    {/* Name */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Your name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            name="name"
                            autoComplete="name"
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />
                        {errors.name && (
                            <p className="mt-1 text-sm text-red-600">{errors.name[0]}</p>
                        )}
                    </div>

                    {/* Shop Name */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Shop / Business name
                        </label>

                        <input
                            value={shopName}
                            onChange={(e) => setShopName(e.target.value)}
                            type="text"
                            name="shop_name"
                            autoComplete="organization"
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />
                        {errors.shop_name && (
                            <p className="mt-1 text-sm text-red-600">{errors.shop_name[0]}</p>
                        )}
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Phone number
                        </label>

                        <div className="flex w-full overflow-hidden rounded-lg border border-gray-300 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">

                            <span className="flex items-center border-r border-gray-300 bg-gray-50 px-4 text-sm text-gray-600">
                                +977
                            </span>

                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) =>
                                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                                }
                                name="phone"
                                maxLength={10}
                                inputMode="numeric"
                                autoComplete="tel-national"
                                required
                                placeholder="98XXXXXXXX"
                                className="w-full px-4 py-3 outline-none"
                            />

                        </div>

                        {errors.phone && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.phone[0]}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                name="password"
                                minLength={8}
                                autoComplete="new-password"
                                required
                                type={showPassword ? "text" : "password"}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-16 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                            />

                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                type="button"
                                className="absolute cursor-pointer inset-y-0 right-0 px-4 text-sm font-medium text-gray-500"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>

                        {errors.password && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.password.join(" ")}
                            </p>
                        )}

                        <p className="mt-1 text-xs text-gray-500">
                            At least 8 characters
                        </p>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full cursor-pointer rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Creating..." : "Create account"}
                    </button>
                </form>
                <p className="mt-5 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-blue-600 hover:text-blue-700"
                    >
                        Log in
                    </Link>
                </p>
            </div>
        </main>
    );
}

export default Register;