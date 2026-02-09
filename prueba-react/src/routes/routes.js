import { jsx as _jsx } from "react/jsx-runtime";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterForm";
import InboxPage from "@/pages/InboxPage";
export const routes = [
    { path: "/", element: _jsx(InboxPage, {}), protected: true },
    { path: "/login", element: _jsx(LoginPage, {}) },
    { path: "/register", element: _jsx(RegisterPage, {}) },
    { path: "/inbox", element: _jsx(InboxPage, {}), protected: true },
];
