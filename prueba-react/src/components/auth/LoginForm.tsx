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
        } catch {
            alert("Error en login");
        }
    };

    return (
        <form className="space-y-5">
            <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <i className="fas fa-user"></i>
                </span>
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>
            <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <i className="fas fa-lock"></i>
                </span>
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>
            <button
                type="button"
                onClick={handleLogin}
                className="w-full bg-[#0a2342] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#102d5c] transition-colors"
            >
                Entrar
            </button>
            <div className="text-center mt-4">
                <Link to="/register" className="text-sm text-blue-700 hover:underline">
                    ¿No tienes cuenta? Regístrate aquí
                </Link>
            </div>
        </form>
    );
}
