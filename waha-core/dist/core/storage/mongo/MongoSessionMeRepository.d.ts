import { ISessionMeRepository } from '@waha/core/storage/ISessionMeRepository';
import { MeInfo } from '@waha/structures/sessions.dto';
import { MongoStore } from './MongoStore';
export declare class MongoSessionMeRepository extends ISessionMeRepository {
    private collection;
    constructor(store: MongoStore);
    upsertMe(sessionName: string, me: MeInfo): Promise<void>;
    getMe(sessionName: string): Promise<MeInfo>;
    getMeBySessions(sessionNames: string[]): Promise<Map<string, MeInfo | null>>;
    removeMe(sessionName: string): Promise<void>;
    init(): Promise<void>;
}
