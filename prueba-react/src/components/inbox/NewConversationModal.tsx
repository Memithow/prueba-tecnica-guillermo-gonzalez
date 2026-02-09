// src/components/inbox/NewConversationModal.tsx
import { useState, useEffect } from "react";
import { ConversationsService } from "@/services/ConversationsService";
import { UsersService } from "@/services/UsersService"; // servicio para listar usuarios
import { useAuth } from "@/context/AuthContext";

interface Props {
    onClose: () => void;
    onCreated: () => void;
}

export default function NewConversationModal({ onClose, onCreated }: Props) {
    const { user } = useAuth();
    const [title, setTitle] = useState("");
    const [recipientId, setRecipientId] = useState<number | null>(null);
    const [message, setMessage] = useState("");
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if(!user) return;

        const fetchUsers = async () => {
            const data = await UsersService.getAll();
            const filtered = data.filter((u: any) => u.id !== user.id);
            setUsers(filtered);
        };
        fetchUsers();
    }, [user]);

    const handleCreate = async () => {
        if (!title.trim() || !recipientId || !message.trim()) return;
        setLoading(true);
        try {
            await ConversationsService.create(
                title,
                message,
                recipientId,
            );

            onCreated();
            onClose();
        } catch (err) {
            alert("Error al crear la conversación");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                >
                    ✕
                </button>
                <h3 className="text-xl font-semibold mb-4">Nueva conversación</h3>
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Título de la conversación"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <select
                        value={recipientId ?? ""}
                        onChange={(e) => setRecipientId(Number(e.target.value))}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                        <option value="">Selecciona destinatario</option>
                        {users.map((u) => (
                            <option key={u.id} value={u.id}>
                                {u.name || u.email}
                            </option>
                        ))}
                    </select>

                    <textarea
                        placeholder="Primer mensaje..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        rows={3}
                    />

                    <button
                        onClick={handleCreate}
                        disabled={loading}
                        className="w-full bg-[#0a2342] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#102d5c] transition disabled:opacity-50"
                    >
                        {loading ? "Creando..." : "Crear conversación"}
                    </button>
                </div>
            </div>
        </div>
    );
}
