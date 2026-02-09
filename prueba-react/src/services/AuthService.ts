// src/services/AuthService.ts
import {backendApi} from "./ApiClient";

export class AuthService {
    static async register(name: string, email: string, password: string, confirm: string) {
        const res = await backendApi.instance.post("/auth/register", {
            name,
            email,
            password,
            password_confirmation: confirm,
        });
        return res.data;
    }

    static async login(email: string, password: string) {
        const res = await backendApi.instance.post("/auth/login", { email, password });
        return res.data;
    }

    static async me() {
        const res = await backendApi.instance.get("/auth/me", {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        return res.data;
    }

    static async logout() {
        await backendApi.instance.post("/auth/logout", {}, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
    }
}
