// src/services/ApiClient.ts
import axios, { AxiosInstance } from "axios";

export interface ApiClientConfig {
    baseURL: string;
    token?: string;
}

export class ApiClient {
    instance: AxiosInstance;

    constructor(config: { baseURL: string }) {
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
