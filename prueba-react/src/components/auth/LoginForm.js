import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/components/auth/LoginForm.tsx
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";
export default function LoginForm() {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleLogin = async () => {
        try {
            await login(email, password);
        }
        catch {
            alert("Error en login");
        }
    };
    return (_jsxs("form", { className: "space-y-5", children: [_jsxs("div", { className: "relative", children: [_jsx("span", { className: "absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400", children: _jsx("i", { className: "fas fa-user" }) }), _jsx("input", { type: "email", placeholder: "Correo electr\u00F3nico", value: email, onChange: e => setEmail(e.target.value), className: "w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" })] }), _jsxs("div", { className: "relative", children: [_jsx("span", { className: "absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400", children: _jsx("i", { className: "fas fa-lock" }) }), _jsx("input", { type: "password", placeholder: "Contrase\u00F1a", value: password, onChange: e => setPassword(e.target.value), className: "w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" })] }), _jsx("button", { type: "button", onClick: handleLogin, className: "w-full bg-[#0a2342] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#102d5c] transition-colors", children: "Entrar" }), _jsx("div", { className: "text-center mt-4", children: _jsx(Link, { to: "/register", className: "text-sm text-blue-700 hover:underline", children: "\u00BFNo tienes cuenta? Reg\u00EDstrate aqu\u00ED" }) })] }));
}
