// src/services/ConversationsService.ts
import { backendApi } from "./ApiClient";
export class ConversationsService {
    static async getAll() {
        const res = await backendApi.instance.get("/conversations");
        console.log(res, res.data);
        return res.data;
    }
    static async getById(id) {
        const res = await backendApi.instance.get(`/conversations/${id}`);
        return res.data;
    }
    static async create(title, body, recipientId) {
        const res = await backendApi.instance.post("/conversations", {
            title,
            body,
            recipient_id: recipientId,
        });
        return res.data;
    }
}
