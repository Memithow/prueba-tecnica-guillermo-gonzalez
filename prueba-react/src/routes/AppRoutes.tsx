import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { routes } from "./routes";
import type {JSX} from "react";
import {ScreenLoader} from "@/components/auth/screen-loader";

function ProtectedRoute({ children }: { children: JSX.Element }) {
    const { user, loading } = useAuth();

    if(loading){
        return <ScreenLoader/>
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default function AppRoutes() {
    return (
        <Routes>
            {routes.map(({ path, element, protected: isProtected }) => (
                <Route
                    key={path}
                    path={path}
                    element={isProtected ? <ProtectedRoute>{element}</ProtectedRoute> : element}
                />
            ))}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}
