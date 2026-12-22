import { CheckCircle2 } from "lucide-react";

export default function StatusMessage({ message }) {
    if (!message) return null;

    return (
        <div
            role="status"
            className="mb-5 flex items-center gap-2.5 rounded-md bg-[#F0F5F0] px-3.5 py-3 text-sm text-[#285B38]"
        >
            <CheckCircle2 size={17} strokeWidth={1.8} className="shrink-0" />
            <span>{message}</span>
        </div>
    );
}