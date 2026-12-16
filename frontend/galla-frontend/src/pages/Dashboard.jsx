import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom"

const Dashboard = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const successMessage = location.state?.successMessage;

    useEffect(() => {
        if (!successMessage) return;

        const timer = setTimeout(() => {
            navigate("/dashboard", { replace: true, state: null });
        }, 4000);

        return () => clearTimeout(timer);
    }, [successMessage, navigate]);

    return (
        <div>
            {successMessage && (
                <p className="text-sm font-medium text-green-700">
                    {successMessage}
                </p>
            )}

            <div>Dashboard</div>
        </div>

    )
}

export default Dashboard