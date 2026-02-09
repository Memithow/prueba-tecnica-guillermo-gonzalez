// src/services/MessagesService.ts
import { backendApi } from "./ApiClient";
export class MessagesService {
    static async send(conversationId, body) {
        const res = await backendApi.instance.post(`/conversations/${conversationId}/messages`, {
            body
        });
        return res.data;
    }
    static async getAll(conversationId) {
        const res = await backendApi.instance.get(`/conversations/${conversationId}/messages`);
        return res.data;
    }
}
