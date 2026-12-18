
import { useEffect, useState } from "react";
import { handleAPIError } from "../utils/apiError";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";

const Dashboard = () => {
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const { logout, loginMessage, clearLoginMessage } = useAuth();
    const message = loginMessage;


    useEffect(() => {
        if (!loginMessage) return;

        const timer = setTimeout(clearLoginMessage, 4000);

        return () => clearTimeout(timer);
    }, [loginMessage, clearLoginMessage]);

    const handleLogout = async () => {
        setLoading(true);
        setErrors({});

        try {
            await logout();
        } catch (error) {
            setErrors(handleAPIError(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {message && (
                <p className="text-sm font-medium text-green-700">
                    {message}
                </p>
            )}

            <div>Dashboard</div>

            {errors.general && (
                <p className="text-sm text-red-600">
                    {errors.general}
                </p>
            )}

            <button
                onClick={handleLogout}
                disabled={loading}
            >
                {loading ? (
                    <>
                        Logging out...
                        <Loading size="sm" />
                    </>
                ) : (
                    "Logout"
                )}
            </button>
        </div>
    );
};

export default Dashboard;
