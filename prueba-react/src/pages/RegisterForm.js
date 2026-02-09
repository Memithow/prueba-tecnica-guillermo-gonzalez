import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/pages/RegisterPage.tsx
import RegisterForm from "@/components/auth/RegisterForm";
import AuthLayout from "@/layouts/AuthLayout";
export default function RegisterPage() {
    return (_jsxs(AuthLayout, { children: [_jsxs("div", { className: "text-center mb-6", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-800", children: "Registro" }), _jsx("p", { className: "text-gray-500", children: "Crea tu cuenta para comenzar" })] }), _jsx(RegisterForm, {})] }));
}
