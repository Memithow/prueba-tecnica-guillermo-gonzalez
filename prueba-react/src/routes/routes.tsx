import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterForm";
import InboxPage from "@/pages/InboxPage";
import type {JSX} from "react";

export interface AppRoute {
    path: string;
    element: JSX.Element;
    protected?: boolean;
}

export const routes: AppRoute[] = [
    { path: "/", element: <InboxPage />, protected: true },
    { path: "/login", element: <LoginPage /> },
    { path: "/register", element: <RegisterPage /> },
    { path: "/inbox", element: <InboxPage />, protected: true },
];
