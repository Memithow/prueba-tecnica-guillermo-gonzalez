// src/services/UsersService.ts
import { backendApi } from "./ApiClient/index";

export class UsersService {
    static async getAll() {
        const res = await backendApi.instance.get("/users");
        return res.data;
    }
}
