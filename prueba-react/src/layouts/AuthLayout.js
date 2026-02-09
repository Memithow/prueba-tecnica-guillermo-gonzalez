import { jsx as _jsx } from "react/jsx-runtime";
// src/layouts/AuthLayout.tsx
export default function AuthLayout({ children }) {
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-[#fdf6e3]", children: _jsx("div", { className: "w-full max-w-md bg-white shadow-lg rounded-xl p-8", children: children }) }));
}
