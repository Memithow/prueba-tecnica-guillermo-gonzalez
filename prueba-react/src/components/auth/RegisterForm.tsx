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
        } catch {
            alert("Error en registro");
        }
    };

    return (
        <form className="space-y-5">
            <div>
                <label className="block text-sm font-medium text-gray-700">Nombre</label>
                <input
                    type="text"
                    placeholder="Tu nombre"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
                <input
                    type="email"
                    placeholder="ejemplo@correo.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Contraseña</label>
                <input
                    type="password"
                    placeholder="********"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Confirmar contraseña</label>
                <input
                    type="password"
                    placeholder="********"
                    value={confirm}
                    onChange={e => setConfirm(e.target.value)}
                    className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>
            <button
                type="button"
                onClick={handleRegister}
                className="w-full bg-[#0a2342] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#102d5c] transition-colors"
            >
                Registrarse
            </button>
            <div className="text-center mt-4">
                <Link to="/login" className="text-sm text-blue-700 hover:underline">
                    ¿Ya tienes cuenta? Inicia sesión aquí
                </Link>
            </div>
        </form>
    );
}
