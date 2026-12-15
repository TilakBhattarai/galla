import { useLocation } from "react-router-dom"

const Login = () => {
    const location = useLocation();
    const successMessage = location.state?.successMessage;
    return (
        <div>
            {successMessage && (
                <p className="text-sm text-green-700">
                    {successMessage}
                </p>
            )}
        </div>

    )
}

export default Login