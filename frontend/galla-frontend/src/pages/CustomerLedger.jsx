import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Calendar, Phone } from "lucide-react";
import { customerTransactionsQuery } from "../queries/customers";
import { handleAPIError } from "../utils/apiError";

const formatRs = (n) => `Rs. ${Number(n || 0).toLocaleString("en-IN")}`;

const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat("en", {
        day: "numeric",
        month: "short",
        year: "numeric",
    }).format(date);
};

const formatName = (n) =>
    n ? n.trim().charAt(0).toUpperCase() + n.trim().slice(1) : "";

export default function CustomerLedger() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data, isPending, error } = useQuery({
        ...customerTransactionsQuery(id),
        retry: 1,
    });

    const parsedError = error ? handleAPIError(error) : null;
    const errorMessage =
        error?.response?.status === 404
            ? "Customer not found."
            : parsedError?.general || parsedError?.detail || (parsedError ? "Failed to load ledger." : "");

    const customer = data?.customer;
    const balance = Number(data?.balance || 0);
    const dueDate = data?.due_date;
    const transactions = data?.transactions || [];

    const balanceLabel =
        balance > 0 ? "Total to collect" : balance < 0 ? "Advance balance" : "Settled";

    return (
        <div className="min-h-dvh bg-white sm:bg-gray-100 sm:py-6">
            <div className="mx-auto flex h-dvh w-full flex-col overflow-hidden bg-[#F7FAF6] sm:h-[calc(100dvh-3rem)] sm:max-w-xl sm:rounded-xl sm:border sm:border-gray-200 sm:shadow-sm lg:max-w-2xl">
                <header className="flex shrink-0 items-center gap-3 border-b border-gray-200 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
                    <button
                        type="button"
                        aria-label="Back to customers"
                        onClick={() => navigate("/customers")}
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-800 hover:bg-black/5"
                    >
                        <ArrowLeft size={20} strokeWidth={1.75} />
                    </button>

                    <div className="min-w-0 flex-1">
                        <h1 className="truncate text-base font-semibold leading-tight text-gray-900 sm:text-lg">
                            {customer ? formatName(customer.name) : "Customer Ledger"}
                        </h1>
                        {customer?.phone && (
                            <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-gray-600">
                                <Phone size={12} />
                                <span>{customer.phone}</span>
                            </p>
                        )}
                    </div>
                </header>

                {isPending && (
                    <div className="flex flex-1 items-center justify-center px-4 text-sm text-gray-600">
                        Loading ledger...
                    </div>
                )}

                {!isPending && errorMessage && (
                    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
                        <p className="text-sm text-red-600">{errorMessage}</p>
                        <button
                            type="button"
                            onClick={() => navigate("/customers")}
                            className="cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50"
                        >
                            Back to customers
                        </button>
                    </div>
                )}

                {!isPending && !errorMessage && (
                    <>
                        <div className="shrink-0 border-b border-gray-200 bg-white px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-sm text-gray-600">{balanceLabel}</span>
                                <span
                                    className={`whitespace-nowrap font-mono text-xl font-bold tabular-nums sm:text-2xl ${balance > 0
                                            ? "text-red-700"
                                            : balance < 0
                                                ? "text-[#043B1C]"
                                                : "text-gray-900"
                                        }`}
                                >
                                    {formatRs(Math.abs(balance))}
                                </span>
                            </div>

                            {dueDate && (
                                <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
                                    <Calendar size={12} />
                                    <span>Due {formatDate(dueDate)}</span>
                                </p>
                            )}
                        </div>

                        <div className="shrink-0 px-4 pt-4 pb-2 sm:px-6 lg:px-8">
                            <div className="flex items-baseline justify-between">
                                <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                                    Transactions
                                </h2>
                                <span className="text-xs text-gray-600">
                                    {transactions.length} {transactions.length === 1 ? "entry" : "entries"}
                                </span>
                            </div>
                        </div>

                        <ul className="min-h-0 flex-1 overflow-y-auto border-t border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
                            {transactions.length === 0 ? (
                                <li className="py-12 text-center text-sm text-gray-600">
                                    No transactions yet.
                                </li>
                            ) : (
                                transactions.map((tx) => {
                                    const isCredit = tx.transaction_type === "CREDIT";
                                    return (
                                        <li
                                            key={tx.id}
                                            className="flex items-center justify-between gap-3 border-b border-gray-200 py-3.5 last:border-b-0"
                                        >
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-gray-900">
                                                    {tx.description || (isCredit ? "Credit (Udhar)" : "Payment")}
                                                </p>
                                                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-600">
                                                    <span>{formatDate(tx.date)}</span>
                                                    <span
                                                        className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${isCredit
                                                                ? "bg-red-50 text-red-700"
                                                                : "bg-green-50 text-[#043B1C]"
                                                            }`}
                                                    >
                                                        {isCredit ? "CREDIT" : "PAYMENT"}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="shrink-0 text-right">
                                                <p
                                                    className={`whitespace-nowrap text-sm font-semibold tabular-nums sm:text-base ${isCredit ? "text-red-700" : "text-[#043B1C]"
                                                        }`}
                                                >
                                                    {isCredit ? "+" : "-"} {formatRs(tx.amount)}
                                                </p>
                                                <p className="mt-0.5 whitespace-nowrap text-xs tabular-nums text-gray-500">
                                                    Bal: {formatRs(tx.running_balance)}
                                                </p>
                                            </div>
                                        </li>
                                    );
                                })
                            )}
                        </ul>
                    </>
                )}
            </div>
        </div>
    );
}
