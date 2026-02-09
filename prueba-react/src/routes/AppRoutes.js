import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { routes } from "./routes";
import { ScreenLoader } from "@/components/auth/screen-loader";
function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) {
        return _jsx(ScreenLoader, {});
    }
    if (!user) {
        return _jsx(Navigate, { to: "/login", replace: true });
    }
    return children;
}
export default function AppRoutes() {
    return (_jsxs(Routes, { children: [routes.map(({ path, element, protected: isProtected }) => (_jsx(Route, { path: path, element: isProtected ? _jsx(ProtectedRoute, { children: element }) : element }, path))), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/login", replace: true }) })] }));
}
