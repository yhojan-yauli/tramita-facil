import { SessionConfig } from '@waha/structures/sessions.dto';
import { ISessionConfigRepository } from '../../../core/storage/ISessionConfigRepository';
import { MongoStore } from './MongoStore';
export declare class MongoSessionConfigRepository extends ISessionConfigRepository {
    private collection;
    constructor(store: MongoStore);
    exists(sessionName: string): Promise<boolean>;
    saveConfig(sessionName: string, config: SessionConfig): Promise<void>;
    getConfig(sessionName: string): Promise<SessionConfig>;
    getConfigBySessions(sessionNames: string[]): Promise<Map<string, SessionConfig | null>>;
    deleteConfig(sessionName: string): Promise<void>;
    private getAllWithName;
    getAllConfigs(): Promise<string[]>;
    init(): Promise<void>;
}
