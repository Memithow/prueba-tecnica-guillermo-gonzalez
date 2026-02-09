// src/context/AuthContext.tsx
import { createContext, useContext, useState, useEffect } from "react";
import { AuthService } from "@/services/AuthService";
import {useNavigate} from "react-router-dom";

interface User {
    id: number;
    name: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    setUser: (u: User | null) => void;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string, confirm: string) => Promise<void>;
    logout: () => Promise<void>;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const navigate = useNavigate();

    useEffect(() => {
        const init = async () => {
            try {
                const user = await AuthService.me();
                setUser(user);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        init();
    }, []);

    const login = async (email: string, password: string) => {
        setLoading(true);
        localStorage.removeItem("token");

        const u = await AuthService.login(email, password);
        setUser(u.user);
        localStorage.setItem("token", u.token);

        setLoading(false);

        navigate("/inbox");
    };

    const register = async (name: string, email: string, password: string, confirm: string) => {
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

    return (
        <AuthContext.Provider value={{ user, setUser, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext)!;
