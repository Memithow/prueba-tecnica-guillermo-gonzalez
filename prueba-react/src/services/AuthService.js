// src/services/AuthService.ts
import { backendApi } from "./ApiClient";
export class AuthService {
    static async register(name, email, password, confirm) {
        const res = await backendApi.instance.post("/auth/register", {
            name,
            email,
            password,
            password_confirmation: confirm,
        });
        return res.data;
    }
    static async login(email, password) {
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
