// src/services/ConversationsService.ts
import {backendApi} from "./ApiClient";

export class ConversationsService {
    static async getAll(): Promise<ConversationInterface[]> {
        const res: ConversationsDataInterface = await backendApi.instance.get("/conversations");

        console.log(res, res.data)

        return res.data;
    }

    static async getById(id: number): Promise<ConversationInterface> {
        const res: ConversationDataInterface = await backendApi.instance.get(`/conversations/${id}`);

        return res.data;
    }

    static async create(title: string, body: string, recipientId: number): Promise<ConversationInterface> {
        const res: ConversationDataInterface = await backendApi.instance.post("/conversations", {
            title,
            body,
            recipient_id: recipientId,
        });

        return res.data;
    }
}
