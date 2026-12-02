import { SessionManager } from '@waha/core/abc/manager.abc';
import { ApiKeyDTO, ApiKeyRequest, ScopedApiKeyRequest } from '@waha/structures/apikeys.dto';
export declare class ApiKeysController {
    private manager;
    constructor(manager: SessionManager);
    private get service();
    create(body: ApiKeyRequest): Promise<ApiKeyDTO>;
    list(): Promise<ApiKeyDTO[]>;
    media(body: ScopedApiKeyRequest): Promise<ApiKeyDTO>;
    control(body: ScopedApiKeyRequest): Promise<ApiKeyDTO>;
    update(id: string, body: ApiKeyRequest): Promise<ApiKeyDTO>;
    delete(id: string): Promise<{
        result: true;
    }>;
}
