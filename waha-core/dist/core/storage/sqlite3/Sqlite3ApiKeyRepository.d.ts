import { IApiKeyRepository, ApiKey } from '@waha/core/storage/IApiKeyRepository';
import { LocalStore } from '@waha/core/storage/LocalStore';
import { Sqlite3KVRepository } from '@waha/core/storage/sqlite3/Sqlite3KVRepository';
export declare class Sqlite3ApiKeyRepository extends Sqlite3KVRepository<ApiKey> implements IApiKeyRepository {
    get schema(): import("../Schema").Schema;
    get migrations(): string[];
    get metadata(): Map<string, (entity: ApiKey) => any>;
    constructor(store: LocalStore);
    list(): Promise<ApiKey[]>;
    upsert(key: ApiKey): Promise<ApiKey>;
    getActiveByKey(key: string): Promise<ApiKey | null>;
    getById(id: string): Promise<ApiKey | null>;
    getByKey(key: string): Promise<ApiKey | null>;
    deleteBySession(session: string): Promise<void>;
    protected validateSchema(): Promise<void>;
}
