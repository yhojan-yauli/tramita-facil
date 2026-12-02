import { ISessionWorkerRepository, SessionWorkerInfo } from '@waha/core/storage/ISessionWorkerRepository';
import { MongoStore } from './MongoStore';
export declare class MongoSessionWorkerRepository implements ISessionWorkerRepository {
    private collection;
    constructor(store: MongoStore);
    assign(session: string, worker: string): Promise<void>;
    unassign(session: string, worker: string): Promise<void>;
    remove(session: string): Promise<void>;
    getAll(): Promise<SessionWorkerInfo[]>;
    getSessionsByWorker(worker: string): Promise<string[]>;
    init(): Promise<void>;
}
