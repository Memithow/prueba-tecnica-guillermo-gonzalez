import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/components/auth/RegisterForm.tsx
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";
export default function RegisterForm() {
    const { register } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const handleRegister = async () => {
        try {
            await register(name, email, password, confirm);
        }
        catch {
            alert("Error en registro");
        }
    };
    return (_jsxs("form", { className: "space-y-5", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Nombre" }), _jsx("input", { type: "text", placeholder: "Tu nombre", value: name, onChange: e => setName(e.target.value), className: "mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Correo electr\u00F3nico" }), _jsx("input", { type: "email", placeholder: "ejemplo@correo.com", value: email, onChange: e => setEmail(e.target.value), className: "mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Contrase\u00F1a" }), _jsx("input", { type: "password", placeholder: "********", value: password, onChange: e => setPassword(e.target.value), className: "mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Confirmar contrase\u00F1a" }), _jsx("input", { type: "password", placeholder: "********", value: confirm, onChange: e => setConfirm(e.target.value), className: "mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" })] }), _jsx("button", { type: "button", onClick: handleRegister, className: "w-full bg-[#0a2342] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#102d5c] transition-colors", children: "Registrarse" }), _jsx("div", { className: "text-center mt-4", children: _jsx(Link, { to: "/login", className: "text-sm text-blue-700 hover:underline", children: "\u00BFYa tienes cuenta? Inicia sesi\u00F3n aqu\u00ED" }) })] }));
}
