import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Calendar, MoreVertical, Pencil } from "lucide-react";
import { customerTransactionsQuery } from "../queries/customers";
import { handleAPIError } from "../utils/apiError";
import { formatRelativeDate } from "../utils/formatDate";
import AddCreditModal from "../components/AddCreditModal";
import AddPaymentModal from "../components/AddPaymentModal";
import AddEditCustomerModal from "../components/AddEditCustomerModal";

const formatRs = (n) => `Rs. ${Number(n || 0).toLocaleString("en-IN")}`;

const formatDueDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat("en", {
        day: "numeric",
        month: "short",
    }).format(date);
};

const formatEntryTime = (dateString, createdAt) => {
    const dayLabel = formatRelativeDate(createdAt || dateString);
    if (!createdAt) return dayLabel;

    const dt = new Date(createdAt);
    if (Number.isNaN(dt.getTime())) return dayLabel;

    const timeLabel = new Intl.DateTimeFormat("en", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    }).format(dt);

    return `${dayLabel}, ${timeLabel}`;
};

const formatName = (n) =>
    n ? n.trim().charAt(0).toUpperCase() + n.trim().slice(1) : "";

export default function CustomerLedger() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [showAddCredit, setShowAddCredit] = useState(false);
    const [showAddPayment, setShowAddPayment] = useState(false);
    const [showEditCustomer, setShowEditCustomer] = useState(false);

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
        balance > 0 ? "Amount due" : balance < 0 ? "Advance balance" : "Settled";

    return (
        <div className="min-h-dvh bg-white sm:bg-gray-100 sm:py-6">
            <div className="mx-auto flex h-dvh w-full flex-col overflow-hidden bg-[#F7FAF6] sm:h-[calc(100dvh-3rem)] sm:max-w-xl sm:rounded-xl sm:border sm:border-gray-200 sm:shadow-sm lg:max-w-2xl">
                {/* Header */}
                <header className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            aria-label="Back to customers"
                            onClick={() => navigate("/customers")}
                            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-800 hover:bg-black/5"
                        >
                            <ArrowLeft size={20} strokeWidth={1.75} />
                        </button>

                        <div className="min-w-0">
                            <h1 className="truncate text-base font-semibold leading-tight text-gray-900 sm:text-lg">
                                {customer ? formatName(customer.name) : "Customer Ledger"}
                            </h1>
                            {customer?.phone && (
                                <p className="mt-0.5 truncate text-xs text-gray-600">
                                    {customer.phone}
                                </p>
                            )}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowEditCustomer(true)}
                        aria-label="Edit customer"
                        disabled={!customer}
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-700 hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Pencil size={18} strokeWidth={1.75} />
                    </button>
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
                        {/* Balance summary */}
                        <div className="shrink-0 border-b border-gray-200 px-4 py-5 sm:px-6 lg:px-8">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-sm text-gray-700 sm:text-base">
                                        {balanceLabel}
                                    </p>
                                    {dueDate && (
                                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-600 sm:text-sm">
                                            <Calendar size={14} strokeWidth={1.75} className="shrink-0" />
                                            <span>Repayment due: {formatDueDate(dueDate)}</span>
                                        </p>
                                    )}
                                </div>

                                <span
                                    className={`whitespace-nowrap font-mono text-2xl font-bold tabular-nums sm:text-3xl ${balance < 0 ? "text-[#043B1C]" : "text-gray-900"
                                        }`}
                                >
                                    {formatRs(Math.abs(balance))}
                                </span>
                            </div>
                        </div>

                        {/* History section header */}
                        <div className="flex shrink-0 items-center justify-between px-4 pt-5 pb-3 sm:px-6 lg:px-8">
                            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-gray-700">
                                History
                            </h2>
                            <span className="text-xs text-gray-600">
                                {transactions.length} {transactions.length === 1 ? "entry" : "entries"}
                            </span>
                        </div>

                        {/* Transaction list */}
                        <ul className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8">
                            {transactions.length === 0 ? (
                                <li className="border-t border-gray-200 py-12 text-center text-sm text-gray-600">
                                    No transactions yet.
                                </li>
                            ) : (
                                transactions.map((tx) => {
                                    const isCredit = tx.transaction_type === "CREDIT";
                                    const hasNote = Boolean(tx.description?.trim());
                                    return (
                                        <li
                                            key={tx.id}
                                            className="flex items-center justify-between gap-3 border-t border-gray-200 py-3.5 last:border-b"
                                        >
                                            <div className="min-w-0">
                                                <p
                                                    className={`truncate text-sm sm:text-base ${hasNote
                                                        ? "font-medium text-gray-900"
                                                        : "text-gray-600"
                                                        }`}
                                                >
                                                    {hasNote ? tx.description : "No note"}
                                                </p>
                                                <p className="mt-1 truncate text-xs text-gray-600">
                                                    {formatEntryTime(tx.date, tx.created_at)} · Bal: {formatRs(tx.running_balance)}
                                                </p>
                                            </div>

                                            <div className="flex shrink-0 items-center gap-2">
                                                <div className="text-right">
                                                    <p
                                                        className={`whitespace-nowrap text-sm font-semibold tabular-nums sm:text-base ${isCredit ? "text-gray-900" : "text-[#043B1C]"
                                                            }`}
                                                    >
                                                        {isCredit ? "+" : "-"}
                                                        {formatRs(tx.amount)}
                                                    </p>
                                                    <p
                                                        className={`mt-0.5 text-xs font-medium ${isCredit ? "text-gray-700" : "text-[#043B1C]"
                                                            }`}
                                                    >
                                                        {isCredit ? "Udhar" : "Payment"}
                                                    </p>
                                                </div>

                                                <button
                                                    type="button"
                                                    aria-label="Transaction options"
                                                    disabled
                                                    className="flex h-8 w-8 items-center justify-center rounded-full text-gray-600 opacity-70"
                                                >
                                                    <MoreVertical size={16} />
                                                </button>
                                            </div>
                                        </li>
                                    );
                                })
                            )}
                        </ul>

                        {/* Bottom action buttons */}
                        <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-gray-200 bg-white px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6 lg:px-8">
                            <button
                                type="button"
                                onClick={() => setShowAddCredit(true)}
                                className="h-12 cursor-pointer rounded-md bg-[#043B1C] text-sm font-bold text-white hover:bg-[#064D27]"
                            >
                                Add Credit
                            </button>
                            <button
                                type="button"
                                disabled={balance <= 0}
                                onClick={() => setShowAddPayment(true)}
                                className={`h-12 rounded-md border border-[#043B1C] bg-white text-sm font-bold text-[#043B1C] ${balance <= 0
                                    ? "cursor-not-allowed opacity-50"
                                    : "cursor-pointer hover:bg-gray-50"
                                    }`}
                            >
                                Add Payment
                            </button>
                        </div>
                    </>
                )}
            </div>

            {showAddCredit && (
                <AddCreditModal
                    open={showAddCredit}
                    customerId={id}
                    onClose={() => setShowAddCredit(false)}
                />
            )}

            {showAddPayment && (
                <AddPaymentModal
                    open={showAddPayment}
                    customerId={id}
                    balance={balance}
                    onClose={() => setShowAddPayment(false)}
                />
            )}

            {showEditCustomer && customer && (
                <AddEditCustomerModal
                    open={showEditCustomer}
                    customer={customer}
                    title="Edit Customer"
                    desc="Update customer details."
                    onClose={() => setShowEditCustomer(false)}
                />
            )}
        </div>
    );
}
