import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { handleAPIError } from "../utils/apiError";
import { User, Search, ChevronRight, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { formatRelativeDate } from "../utils/formatDate";
import ConfirmModal from "../components/ConfirmModal";
import AddEditCustomerModal from "../components/AddEditCustomerModal";
import { useQuery, useIsRestoring } from "@tanstack/react-query";
import { customersQuery } from "../queries/customers";
import StatusMessage from "../components/StatusMessage";
import { meQuery } from "../queries/me";
import { Link } from "react-router-dom";

const formatRs = (n) => `Rs. ${Number(n || 0).toLocaleString("en-IN")}`;

const TABS = [
    { key: "customers", label: "Customers" },
    { key: "overdue", label: "Overdue" },
];

export default function Customers() {
    const [query, setQuery] = useState("");
    const [tab, setTab] = useState("customers");
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const [showAddCustomer, setShowAddCustomer] = useState(false);

    const { logout, loginMessage, clearLoginMessage } = useAuth();
    const navigate = useNavigate();
    const isRestoring = useIsRestoring();

    const { data: customers = [], isPending, error } =
        useQuery({ ...customersQuery, retry: 1 });

    const { data: me } = useQuery({ ...meQuery, retry: 1 })

    const loading = isPending && !isRestoring;

    const errors = error ? handleAPIError(error) : "";

    const totalToCollect = customers.reduce((sum, c) => sum + Number(c.balance || 0), 0);

    const q = query.trim().toLowerCase();
    const visible = customers.filter(
        (c) => c.name.toLowerCase().includes(q) || c.phone.includes(q)
    );

    const errorMessage =
        typeof errors === "string" ? errors : errors?.message || errors?.detail || "";

    const formatName = (n) =>
        n ? n.trim().charAt(0).toUpperCase() + n.trim().slice(1) : "";

    useEffect(() => {
        if (!loginMessage) return;

        const timer = setTimeout(() => {
            clearLoginMessage();
        }, 4000);

        return () => clearTimeout(timer);
    }, [loginMessage, clearLoginMessage]);

    console.log(customers)

    return (
        <div className="min-h-dvh bg-white sm:bg-gray-100 sm:py-6">
            <div className="mx-auto flex h-dvh w-full flex-col overflow-hidden bg-[#F7FAF6] sm:h-[calc(100dvh-3rem)] sm:max-w-xl sm:rounded-xl sm:border sm:border-gray-200 sm:shadow-sm lg:max-w-2xl">

                <header className="flex shrink-0 items-center justify-between gap-5 border-b border-gray-200 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
                    <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#0B3B1E]">
                            Galla
                        </p>
                        <h1 className="truncate text-base font-semibold leading-tight text-gray-900 sm:text-lg">
                            {me?.shop_name ?? "My Shop"}
                        </h1>
                    </div>
                    <div className="flex items-center">
                        <Link to="/profile" aria-label="Profile" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gray-800 hover:bg-black/5">
                            <User size={20} strokeWidth={1.75} />
                        </Link>

                        {showLogoutConfirm && (
                            <ConfirmModal
                                open={showLogoutConfirm}
                                title="Log out?"
                                message="Are you sure you want to log out?"
                                confirmText="Log out"
                                onConfirm={async () => {
                                    await logout();
                                    setShowLogoutConfirm(false);
                                }}
                                onCancel={() => setShowLogoutConfirm(false)}
                            />
                        )}

                        <button
                            type="button"
                            aria-label="Log out"
                            onClick={() => setShowLogoutConfirm(true)}
                            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-800 hover:bg-black/5"
                        >
                            <LogOut size={20} strokeWidth={1.75} />
                        </button>
                    </div>
                </header>

                {loginMessage && (
                    <StatusMessage message={loginMessage} />
                )}

                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
                    <span className="text-sm text-gray-600">Total to collect</span>
                    <span className="whitespace-nowrap font-mono text-xl font-bold tabular-nums text-gray-900 sm:text-2xl">
                        {formatRs(totalToCollect)}
                    </span>
                </div>

                <div className="shrink-0 px-4 pt-5 sm:px-6 lg:px-8">
                    <div className="mb-3 flex items-baseline justify-between">
                        <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">Customers</h2>
                        <span className="text-xs text-gray-600">{customers.length} customers</span>
                    </div>

                    <div className="relative">
                        <Search
                            size={18}
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-700"
                        />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search customer"
                            className="h-12 w-full rounded-md border border-gray-300 bg-white pl-11 pr-4 text-base text-gray-900 placeholder-gray-500 outline-none focus:border-[#0B3B1E] focus:ring-1 focus:ring-[#0B3B1E] sm:text-sm"
                        />
                    </div>
                </div>

                <ul className="mt-4 min-h-0 flex-1 overflow-y-auto border-t border-gray-200 px-4 sm:px-6 lg:px-8">
                    {loading && (
                        <li className="py-10 text-center text-sm text-gray-600">Loading...</li>
                    )}
                    {errorMessage && !loading && (
                        <li className="py-10 text-center text-sm text-red-600">{errorMessage}</li>
                    )}
                    {visible.map((c) => (
                        <li key={c.id} className="border-b border-gray-200">
                            <button
                                type="button"
                                onClick={() => navigate(`/customers/${c.id}`)}
                                className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 py-3 text-left hover:bg-black/[0.02]"
                            >
                                <div className="min-w-0">
                                    <p className="truncate font-semibold text-gray-900">{formatName(c.name)}</p>
                                    <p className="mt-0.5 truncate text-xs text-gray-600">
                                        {c.phone} · {formatRelativeDate(c.created_at)}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                                    <span className="whitespace-nowrap text-sm font-semibold tabular-nums text-gray-900 sm:text-base">
                                        {formatRs(c.balance)}
                                    </span>
                                    <ChevronRight size={16} className="text-gray-700" />
                                </div>
                            </button>
                        </li>
                    ))}

                    {!isRestoring && !loading && !errorMessage && visible.length === 0 && (
                        <li className="py-10 text-center text-sm text-gray-600">
                            No customer found
                        </li>
                    )}
                </ul>

                <div className="shrink-0 border-t border-gray-200 bg-[#F7FAF6] pb-[env(safe-area-inset-bottom)]">
                    <div className="px-4 pt-4 sm:px-6 lg:px-8">
                        <button
                            type="button"
                            onClick={() => setShowAddCustomer(true)}
                            className="h-12 w-full rounded-md cursor-pointer bg-[#043B1C] text-sm font-bold text-white hover:bg-[#06502A] active:bg-[#032D15]"
                        >
                            Add customer
                        </button>
                    </div>

                    <nav className="mt-3 grid grid-cols-2">
                        {TABS.map((t) => {
                            const active = tab === t.key;
                            return (
                                <button
                                    key={t.key}
                                    type="button"
                                    onClick={() => setTab(t.key)}
                                    className={`border-b-4 py-3 cursor-pointer text-xs font-semibold sm:text-sm ${active
                                        ? "border-[#043B1C] text-[#043B1C]"
                                        : "border-transparent text-gray-700"
                                        }`}
                                >
                                    {t.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </div>

            {showAddCustomer && (
                <AddEditCustomerModal
                    open={showAddCustomer}
                    onClose={() => setShowAddCustomer(false)}
                />
            )}


        </div>
    );
}