import { ApiFactory } from "./ApiFactory";

// @ts-ignore
const API_URL = import.meta.env.VITE_API_URL;

export const backendApi = ApiFactory.create({
    baseURL: API_URL,
    token: localStorage.getItem("token") || undefined,
});

