import { jsx as _jsx } from "react/jsx-runtime";
// src/context/AuthContext.tsx
import { createContext, useContext, useState, useEffect } from "react";
import { AuthService } from "@/services/AuthService";
import { useNavigate } from "react-router-dom";
const AuthContext = createContext(undefined);
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const init = async () => {
            try {
                const user = await AuthService.me();
                setUser(user);
            }
            catch {
                setUser(null);
            }
            finally {
                setLoading(false);
            }
        };
        init();
    }, []);
    const login = async (email, password) => {
        setLoading(true);
        localStorage.removeItem("token");
        const u = await AuthService.login(email, password);
        setUser(u.user);
        localStorage.setItem("token", u.token);
        setLoading(false);
        navigate("/inbox");
    };
    const register = async (name, email, password, confirm) => {
        setLoading(true);
        localStorage.removeItem("token");
        const u = await AuthService.register(name, email, password, confirm);
        setUser(u.user);
        localStorage.setItem("token", u.token);
        setLoading(false);
        navigate("/inbox");
    };
    const logout = async () => {
        await AuthService.logout();
        setUser(null);
        localStorage.removeItem("token");
        navigate("/login");
    };
    return (_jsx(AuthContext.Provider, { value: { user, setUser, login, register, logout, loading }, children: children }));
};
export const useAuth = () => useContext(AuthContext);
