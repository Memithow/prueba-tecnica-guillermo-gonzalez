// src/services/ApiFactory.ts
import { ApiClient } from "./ApiClient";
export class ApiFactory {
    static create(config) {
        return new ApiClient(config);
    }
}
