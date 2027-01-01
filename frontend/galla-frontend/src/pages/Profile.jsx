import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";
import { meQuery } from "../queries/me";

function Row({ label, value }) {
    return (
        <div className="flex justify-between gap-3 px-4 py-3 text-sm">
            <span className="text-gray-600">{label}</span>
            <span className="text-right font-medium text-gray-900">{value}</span>
        </div>
    );
}

function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
}


function Profile() {
    const { data: me, isPending } = useQuery(meQuery);

    if (isPending) return <p className="p-4">Loading...</p>;
    if (!me) return <p className="p-4">Could not load profile.</p>;

    return (
        <div className="min-h-dvh bg-[#F7FAF6]">
            <div className="mx-auto max-w-xl lg:max-w-2xl">
                <header className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <Link to="/customers" aria-label="Back to customers" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-black/5">
                            <ArrowLeft size={20} />
                        </Link>
                        <h1 className="text-base font-semibold text-gray-900">Profile</h1>
                    </div>

                    <Link to="/editProfile" aria-label="Edit profile" className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-700 hover:bg-black/5">
                        <Pencil size={18} strokeWidth={1.75} />
                    </Link>
                </header>

                <div className="px-4 py-8">
                    <div className="text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#043B1C] text-2xl font-semibold text-white">
                            {me.name?.charAt(0).toUpperCase()}
                        </div>
                        <h2 className="mt-3 text-xl font-semibold text-gray-900">{capitalize(me.name)}</h2>
                        <p className="text-sm text-gray-600">{me.shop_name}</p>
                    </div>

                    <div className="mt-6 divide-y divide-gray-200 rounded-md border border-gray-200 bg-white">
                        <Row label="Name" value={capitalize(me.name)} />
                        <Row label="Shop name" value={capitalize(me.shop_name)} />
                        <Row label="Phone" value={`+977 ${me.phone}`} />
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Profile