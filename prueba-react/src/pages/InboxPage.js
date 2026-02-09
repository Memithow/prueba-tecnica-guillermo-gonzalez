import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/pages/InboxPage.tsx
import { useEffect, useState } from "react";
import { ConversationsService } from "@/services/ConversationsService";
import { useAuth } from "@/context/AuthContext";
import MessageThread from "@/components/inbox/MessageThread";
import NewConversationModal from "@/components/inbox/NewConversationModal";
export default function InboxPage() {
    const { logout, user } = useAuth();
    const [conversations, setConversations] = useState([]);
    const [selectedConv, setSelectedConv] = useState(null);
    const [refresh, setRefresh] = useState(0);
    const [showNewConv, setShowNewConv] = useState(false);
    useEffect(() => {
        const fetchConversations = async () => {
            const data = await ConversationsService.getAll();
            setConversations(data);
        };
        fetchConversations();
    }, [refresh]);
    const openConversation = async (conv) => {
        setSelectedConv(conv);
        const data = await ConversationsService.getById(conv.id);
    };
    return (_jsxs("div", { className: "min-h-screen bg-[#fdf6e3] flex flex-col", children: [_jsxs("header", { className: "bg-[#0a2342] text-white px-6 py-4 flex justify-between items-center shadow", children: [_jsx("h1", { className: "text-xl font-bold", children: "Inbox" }), _jsxs("div", { className: "space-x-4", children: [_jsx("button", { onClick: () => setShowNewConv(true), className: "bg-white text-[#0a2342] px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition", children: "Nueva conversaci\u00F3n" }), _jsx("button", { onClick: logout, className: "bg-white text-[#0a2342] px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition", children: "Logout" })] })] }), _jsxs("main", { className: "flex-1 p-6 grid grid-cols-3 gap-3", children: [_jsxs("div", { className: "bg-white shadow rounded-lg p-6", children: [_jsx("h2", { className: "text-lg font-semibold mb-4 text-gray-800", children: "Tus conversaciones" }), conversations.length === 0 ? (_jsx("p", { className: "text-gray-500", children: "No tienes conversaciones a\u00FAn." })) : (_jsx("ul", { className: "divide-y divide-gray-200", children: conversations.map((conv) => (_jsxs("li", { onClick: () => openConversation(conv), className: "py-3 items-center hover:bg-gray-50 px-2 rounded-md cursor-pointer", children: [_jsx("p", { className: "text-sm mb-2", children: (() => {
                                                const userDestination = conv.users.find(({ id }) => user && user.id !== id);
                                                return userDestination
                                                    ? `${userDestination.name} ${userDestination.email}`
                                                    : "";
                                            })() }), _jsx("p", { className: "text-gray-700 font-medium mb-3", children: conv.title || "Sin título" }), _jsx("p", { className: "text-sm text-gray-400 text-end", children: conv.updated_at
                                                ? new Date(conv.updated_at).toLocaleDateString()
                                                : "" })] }, conv.id))) }))] }), _jsx("div", { className: "col-span-2", children: selectedConv && (_jsx(MessageThread, { selectedConv: selectedConv, onClose: () => {
                                setSelectedConv(null);
                                setRefresh((prev) => prev + 1);
                            }, refresh: refresh })) })] }), showNewConv && (_jsx(NewConversationModal, { onClose: () => setShowNewConv(false), onCreated: () => setRefresh((prev) => prev + 1) }))] }));
}
