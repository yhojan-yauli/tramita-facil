import { ISessionAuthRepository } from '@waha/core/storage/ISessionAuthRepository';
import { PsqlStore } from '@waha/core/storage/psql/PsqlStore';
export declare class PsqlSessionAuthRepository implements ISessionAuthRepository {
    private store;
    constructor(store: PsqlStore);
    init(sessionName?: string): Promise<void>;
    clean(sessionName: string): Promise<void>;
}
