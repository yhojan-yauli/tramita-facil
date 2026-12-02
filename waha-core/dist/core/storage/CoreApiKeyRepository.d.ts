import { ApiKey, IApiKeyRepository } from '@waha/core/storage/IApiKeyRepository';
export declare class CoreApiKeyRepository implements IApiKeyRepository {
    init(): Promise<void>;
    list(): Promise<ApiKey[]>;
    getActiveByKey(key: string): Promise<ApiKey | null>;
    getById(id: string): Promise<ApiKey | null>;
    getByKey(key: string): Promise<ApiKey | null>;
    upsert(key: ApiKey): Promise<ApiKey>;
    deleteById(id: string): Promise<void>;
    deleteBySession(session: string): Promise<void>;
}
