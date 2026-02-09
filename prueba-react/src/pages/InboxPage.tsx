// src/pages/InboxPage.tsx
import { useEffect, useState } from "react";
import { ConversationsService } from "@/services/ConversationsService";
import { useAuth } from "@/context/AuthContext";
import MessageThread from "@/components/inbox/MessageThread";
import NewConversationModal from "@/components/inbox/NewConversationModal";

export default function InboxPage() {
    const { logout, user } = useAuth();
    const [conversations, setConversations] = useState<ConversationInterface[]>([]);
    const [selectedConv, setSelectedConv] = useState<ConversationInterface | null>(null);
    const [refresh, setRefresh] = useState<number>(0);
    const [showNewConv, setShowNewConv] = useState<boolean>(false);

    useEffect(() => {
        const fetchConversations = async () => {
            const data = await ConversationsService.getAll();

            setConversations(data);
        };
        fetchConversations();
    }, [refresh]);

    const openConversation = async (conv: any) => {
        setSelectedConv(conv);
        const data = await ConversationsService.getById(conv.id);
    };

    return (
        <div className="min-h-screen bg-[#fdf6e3] flex flex-col">
            {/* Navbar */}
            <header className="bg-[#0a2342] text-white px-6 py-4 flex justify-between items-center shadow">
                <h1 className="text-xl font-bold">Inbox</h1>
                <div className="space-x-4">
                    <button
                        onClick={() => setShowNewConv(true)}
                        className="bg-white text-[#0a2342] px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
                    >
                        Nueva conversación
                    </button>
                    <button
                        onClick={logout}
                        className="bg-white text-[#0a2342] px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
                    >
                        Logout
                    </button>
                </div>
            </header>

            {/* Lista de conversaciones */}
            <main className="flex-1 p-6 grid grid-cols-3 gap-3">
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold mb-4 text-gray-800">
                        Tus conversaciones
                    </h2>
                    {conversations.length === 0 ? (
                        <p className="text-gray-500">No tienes conversaciones aún.</p>
                    ) : (
                        <ul className="divide-y divide-gray-200">
                            {
                                conversations.map((conv) => (
                                <li
                                    key={conv.id}
                                    onClick={() => openConversation(conv)}
                                    className="py-3 items-center hover:bg-gray-50 px-2 rounded-md cursor-pointer"
                                >
                                    <p className="text-sm mb-2">{(() => {
                                        const userDestination = conv.users.find(
                                            ({id}) => user && user.id !== id
                                        );

                                        return userDestination
                                            ? `${userDestination.name} ${userDestination.email}`
                                            : "";
                                    })()}</p>
                                    <p className="text-gray-700 font-medium mb-3">
                                        {conv.title || "Sin título"}
                                    </p>
                                    <p className="text-sm text-gray-400 text-end">
                                        {
                                            conv.updated_at
                                                ? new Date(conv.updated_at).toLocaleDateString()
                                                : ""
                                        }
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <div className="col-span-2">
                    {/* Modal de mensajes */}
                    {selectedConv && (
                        <MessageThread
                            selectedConv={selectedConv}
                            onClose={() => {
                                setSelectedConv(null);
                                setRefresh((prev) => prev + 1);
                            }}
                            refresh={refresh}
                        />
                    )}
                </div>
            </main>


            {/* Modal nueva conversación */}
            {showNewConv && (
                <NewConversationModal
                    onClose={() => setShowNewConv(false)}
                    onCreated={() => setRefresh((prev) => prev + 1)}
                />
            )}
        </div>
    );
}
