// src/services/MessagesService.ts
import { backendApi } from "./ApiClient";

export class MessagesService {
    static async send(conversationId: number, body: string): Promise<MessageInterface> {
        const res: MessageDataInterface = await backendApi.instance.post(`/conversations/${conversationId}/messages`, {
            body
        });

        return res.data;
    }

    static async getAll(conversationId: number): Promise<MessageInterface[]> {
        const res: MessagesDataInterface = await backendApi.instance.get(`/conversations/${conversationId}/messages`);

        return res.data;
    }
}
