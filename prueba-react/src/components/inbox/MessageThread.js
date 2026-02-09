import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { MessagesService } from "@/services/MessagesService";
import { useAuth } from "@/context/AuthContext";
export default function MessageThread({ selectedConv, onClose, refresh }) {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const { user } = useAuth();
    useEffect(() => {
        const load = async () => {
            const data = await MessagesService.getAll(selectedConv.id);
            setMessages(data);
        };
        load();
    }, [selectedConv, refresh]);
    const sendMessage = async () => {
        if (!selectedConv || !newMessage.trim())
            return;
        const msg = await MessagesService.send(selectedConv.id, newMessage);
        setMessages([...messages, msg]);
        setNewMessage("");
    };
    return (_jsxs("div", { className: "bg-white rounded-lg shadow-lg p-6", children: [_jsxs("div", { className: "relative", children: [_jsx("button", { onClick: () => onClose(), className: "absolute top-2 right-2 text-gray-500 hover:text-gray-700", children: "\u2715" }), _jsxs("h3", { className: "text-xl font-semibold mb-4", children: [selectedConv.title || "Conversación", _jsx("small", { className: "ml-3", children: (() => {
                                    const userDestination = selectedConv.users.find(({ id }) => user && user.id !== id);
                                    return userDestination
                                        ? `${userDestination.name} - ${userDestination.email}`
                                        : "";
                                })() })] })] }), _jsx("div", { className: "space-y-3 h-[67vh] overflow-y-auto mb-4", children: messages.map((msg) => (_jsxs("div", { className: `p-2 rounded-lg ${user && msg.user_id !== user.id
                        ? "bg-blue-100 text-left"
                        : "bg-gray-100 text-right"}`, children: [_jsxs("small", { className: "text-sm text-gray-400", children: [msg.user.name, " - ", msg.user.email] }), _jsx("p", { className: "my-1 text-gray-700", children: msg.body }), _jsx("span", { className: "text-xs text-gray-400", children: new Date(msg.created_at).toLocaleTimeString() })] }, msg.id))) }), _jsxs("div", { className: "flex space-x-2", children: [_jsx("input", { type: "text", placeholder: "Escribe un mensaje...", value: newMessage, onChange: (e) => setNewMessage(e.target.value), className: "flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" }), _jsx("button", { onClick: sendMessage, className: "bg-[#0a2342] text-white px-4 py-2 rounded-lg hover:bg-[#102d5c] transition", children: "Enviar" })] })] }));
}
