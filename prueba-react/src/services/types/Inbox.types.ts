interface ConversationInterface {
    id: number;
    title: string;
    user_id: number;
    messages: MessageInterface[];
    users: UserInterface[];
    updated_at: Date;
}

interface MessageInterface {
    id: number;
    user_id: number;
    body: string;
    created_at: Date;
    user: UserInterface;
}

interface UserInterface {
    id: number;
    name: string;
    email: string;
}

interface MessagesDataInterface {
    data: MessageInterface[];
}

interface MessageDataInterface {
    data: MessageInterface;
}

interface ConversationDataInterface {
    data: ConversationInterface;
}

interface ConversationsDataInterface {
    data: ConversationInterface[];
}