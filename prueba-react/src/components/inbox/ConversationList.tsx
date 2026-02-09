// src/components/ConversationList.tsx
interface Conversation {
    id: number;
    title: string;
}

interface Props {
    conversations: Conversation[];
    onSelect: (id: number) => void;
}

export default function ConversationList({ conversations, onSelect }: Props) {
    return (
        <aside>
            <h2>Conversaciones</h2>
            <ul>
                {conversations.map((c) => (
                    <li key={c.id}>
                        <button onClick={() => onSelect(c.id)}>{c.title}</button>
                    </li>
                ))}
            </ul>
        </aside>
    );
}
