// src/services/ApiFactory.ts
import { ApiClient } from "./ApiClient";
import type { ApiClientConfig } from "./ApiClient";

export class ApiFactory {
    static create(config: ApiClientConfig): ApiClient {
        return new ApiClient(config);
    }
}
