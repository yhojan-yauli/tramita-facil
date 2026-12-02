import { ISessionConfigRepository } from '@waha/core/storage/ISessionConfigRepository';
import { PsqlKVRepository } from '@waha/core/storage/psql/PsqlKVRepository';
import { PsqlStore } from '@waha/core/storage/psql/PsqlStore';
import { SessionConfig } from '@waha/structures/sessions.dto';
declare class SessionConfigInfo {
    id: string;
    config?: SessionConfig;
}
export declare class PsqlSessionConfigRepository extends PsqlKVRepository<SessionConfigInfo> implements ISessionConfigRepository {
    constructor(store: PsqlStore);
    get schema(): import("../Schema").Schema;
    get migrations(): string[];
    saveConfig(sessionName: string, config: SessionConfig): Promise<void>;
    getConfig(sessionName: string): Promise<SessionConfig | null>;
    getConfigBySessions(sessionNames: string[]): Promise<Map<string, SessionConfig | null>>;
    exists(sessionName: string): Promise<boolean>;
    deleteConfig(sessionName: string): Promise<void>;
    getAllConfigs(): Promise<string[]>;
    protected validateSchema(): Promise<void>;
}
export {};
