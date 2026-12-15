import { useState } from "react";

function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState("");
    const [shopName, setShopName] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        setUsername("");
        setPassword("");
        setPhone("");
        setShopName("");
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

                    {/* Name */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Your name
                        </label>

                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            name="name"
                            autoComplete="name"
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />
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
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Phone number
                        </label>

                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            name="phone"
                            maxLength={10}
                            inputMode="numeric"
                            autoComplete="tel"
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />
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
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                        <p className="mt-1 text-xs text-gray-500">
                            At least 8 characters
                        </p>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        Create account
                    </button>

                </form>
            </div>
        </main>
    );
}

export default Register;