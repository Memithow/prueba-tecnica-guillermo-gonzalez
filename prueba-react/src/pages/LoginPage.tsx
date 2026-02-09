// src/pages/LoginPage.tsx
import LoginForm from "@/components/auth/LoginForm";
import AuthLayout from "@/layouts/AuthLayout";
import {useEffect} from "react";
import {useAuth} from "@/context/AuthContext";
import {useNavigate} from "react-router-dom";

export default function LoginPage() {
    const { user, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if(user && !loading){
            navigate("/inbox");
        }
    }, []);

    return (
        <AuthLayout>
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Login</h1>
                <p className="text-gray-500">Accede a tu cuenta</p>
            </div>
            <LoginForm />
        </AuthLayout>
    );
}
