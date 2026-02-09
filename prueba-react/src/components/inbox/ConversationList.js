import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function ConversationList({ conversations, onSelect }) {
    return (_jsxs("aside", { children: [_jsx("h2", { children: "Conversaciones" }), _jsx("ul", { children: conversations.map((c) => (_jsx("li", { children: _jsx("button", { onClick: () => onSelect(c.id), children: c.title }) }, c.id))) })] }));
}
