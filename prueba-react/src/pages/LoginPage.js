import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/pages/LoginPage.tsx
import LoginForm from "@/components/auth/LoginForm";
import AuthLayout from "@/layouts/AuthLayout";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
export default function LoginPage() {
    const { user, loading } = useAuth();
    const navigate = useNavigate();
    useEffect(() => {
        if (user && !loading) {
            navigate("/inbox");
        }
    }, []);
    return (_jsxs(AuthLayout, { children: [_jsxs("div", { className: "text-center mb-6", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-800", children: "Login" }), _jsx("p", { className: "text-gray-500", children: "Accede a tu cuenta" })] }), _jsx(LoginForm, {})] }));
}
