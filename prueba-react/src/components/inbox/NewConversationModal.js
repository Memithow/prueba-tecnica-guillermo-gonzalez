import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/components/inbox/NewConversationModal.tsx
import { useState, useEffect } from "react";
import { ConversationsService } from "@/services/ConversationsService";
import { UsersService } from "@/services/UsersService"; // servicio para listar usuarios
import { useAuth } from "@/context/AuthContext";
export default function NewConversationModal({ onClose, onCreated }) {
    const { user } = useAuth();
    const [title, setTitle] = useState("");
    const [recipientId, setRecipientId] = useState(null);
    const [message, setMessage] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (!user)
            return;
        const fetchUsers = async () => {
            const data = await UsersService.getAll();
            const filtered = data.filter((u) => u.id !== user.id);
            setUsers(filtered);
        };
        fetchUsers();
    }, [user]);
    const handleCreate = async () => {
        if (!title.trim() || !recipientId || !message.trim())
            return;
        setLoading(true);
        try {
            await ConversationsService.create(title, message, recipientId);
            onCreated();
            onClose();
        }
        catch (err) {
            alert("Error al crear la conversación");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center", children: _jsxs("div", { className: "bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative", children: [_jsx("button", { onClick: onClose, className: "absolute top-2 right-2 text-gray-500 hover:text-gray-700", children: "\u2715" }), _jsx("h3", { className: "text-xl font-semibold mb-4", children: "Nueva conversaci\u00F3n" }), _jsxs("div", { className: "space-y-4", children: [_jsx("input", { type: "text", placeholder: "T\u00EDtulo de la conversaci\u00F3n", value: title, onChange: (e) => setTitle(e.target.value), className: "w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" }), _jsxs("select", { value: recipientId ?? "", onChange: (e) => setRecipientId(Number(e.target.value)), className: "w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none", children: [_jsx("option", { value: "", children: "Selecciona destinatario" }), users.map((u) => (_jsx("option", { value: u.id, children: u.name || u.email }, u.id)))] }), _jsx("textarea", { placeholder: "Primer mensaje...", value: message, onChange: (e) => setMessage(e.target.value), className: "w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none", rows: 3 }), _jsx("button", { onClick: handleCreate, disabled: loading, className: "w-full bg-[#0a2342] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#102d5c] transition disabled:opacity-50", children: loading ? "Creando..." : "Crear conversación" })] })] }) }));
}
