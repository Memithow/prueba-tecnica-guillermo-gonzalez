// src/services/ApiClient.ts
import axios from "axios";
export class ApiClient {
    instance;
    constructor(config) {
        this.instance = axios.create({
            baseURL: config.baseURL,
        });
        // Interceptor para inyectar token dinámicamente
        this.instance.interceptors.request.use((req) => {
            const token = localStorage.getItem("token");
            if (token) {
                req.headers.Authorization = `Bearer ${token}`;
            }
            return req;
        });
    }
}
