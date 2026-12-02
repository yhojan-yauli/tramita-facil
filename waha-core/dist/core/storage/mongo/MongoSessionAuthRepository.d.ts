import { ISessionAuthRepository } from '../../../core/storage/ISessionAuthRepository';
import { MongoStore } from './MongoStore';
export declare class MongoSessionAuthRepository implements ISessionAuthRepository {
    private store;
    constructor(store: MongoStore);
    init(sessionName?: string): Promise<void>;
    clean(sessionName: string): Promise<void>;
}
