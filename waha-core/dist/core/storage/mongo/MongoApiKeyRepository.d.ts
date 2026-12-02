import { ApiKey, IApiKeyRepository } from '@waha/core/storage/IApiKeyRepository';
import { MongoStore } from './MongoStore';
export declare class MongoApiKeyRepository implements IApiKeyRepository {
    private collection;
    constructor(store: MongoStore);
    init(): Promise<void>;
    list(): Promise<ApiKey[]>;
    upsert(key: ApiKey): Promise<ApiKey>;
    getActiveByKey(key: string): Promise<ApiKey | null>;
    getById(id: string): Promise<ApiKey | null>;
    getByKey(key: string): Promise<ApiKey | null>;
    deleteById(id: string): Promise<void>;
    deleteBySession(session: string): Promise<void>;
    private stripId;
}
