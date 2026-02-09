import { useEffect, useState } from "react";
import { MessagesService } from "@/services/MessagesService";
import {useAuth} from "@/context/AuthContext";

export default function MessageThread(
    { selectedConv, onClose, refresh }: { selectedConv: ConversationInterface; onClose: () => void; refresh: number }
) {
    const [messages, setMessages] = useState<MessageInterface[]>([]);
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
        if (!selectedConv || !newMessage.trim()) return;
        const msg = await MessagesService.send(selectedConv.id, newMessage);
        setMessages([...messages, msg]);
        setNewMessage("");
    };

    return (
        <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="relative">
                <button
                    onClick={() => onClose()}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                >
                    ✕
                </button>
                <h3 className="text-xl font-semibold mb-4">
                    {selectedConv.title || "Conversación"}
                    <small className="ml-3">
                        {(() => {
                            const userDestination = selectedConv.users.find(
                                ({id}) => user && user.id !== id
                            );

                            return userDestination
                                ? `${userDestination.name} - ${userDestination.email}`
                                : "";
                        })()}
                    </small>

                </h3>
            </div>

            <div className="space-y-3 h-[67vh] overflow-y-auto mb-4">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`p-2 rounded-lg ${
                            user && msg.user_id !== user.id
                                ? "bg-blue-100 text-left"
                                : "bg-gray-100 text-right"
                        }`}
                    >
                        <small className="text-sm text-gray-400">{msg.user.name} - {msg.user.email}</small>
                        <p className="my-1 text-gray-700">{msg.body}</p>
                        <span className="text-xs text-gray-400">
                            {new Date(msg.created_at).toLocaleTimeString()}
                        </span>
                    </div>
                ))}
            </div>
            <div className="flex space-x-2">
                <input
                    type="text"
                    placeholder="Escribe un mensaje..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <button
                    onClick={sendMessage}
                    className="bg-[#0a2342] text-white px-4 py-2 rounded-lg hover:bg-[#102d5c] transition"
                >
                    Enviar
                </button>
            </div>
        </div>
    );
}
