import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function OAuthSuccess() {

    const navigate = useNavigate();

    useEffect(() => {

        const params = new URLSearchParams(
            window.location.search
        );

        const token = params.get("token");
        const username = params.get("username");
        const role = params.get("role");

        if (token) {

            localStorage.setItem("token", token);
            localStorage.setItem("username", username);
            localStorage.setItem("role", role);

            if (role === "ADMIN") {
                navigate("/admin");
            } else {
                navigate("/user");
            }
        }

    }, [navigate]);

    return <h2>Logging In...</h2>;
}

export default OAuthSuccess;