import { ISessionWorkerRepository, SessionWorkerInfo } from '@waha/core/storage/ISessionWorkerRepository';
import { PsqlKVRepository } from '@waha/core/storage/psql/PsqlKVRepository';
import { PsqlStore } from '@waha/core/storage/psql/PsqlStore';
export declare class PsqlSessionWorkerRepository extends PsqlKVRepository<SessionWorkerInfo> implements ISessionWorkerRepository {
    get schema(): import("../Schema").Schema;
    get migrations(): string[];
    constructor(store: PsqlStore);
    assign(session: string, worker: string): Promise<void>;
    unassign(session: string, worker: string): Promise<void>;
    remove(session: string): Promise<void>;
    getSessionsByWorker(worker: string): Promise<string[]>;
    protected validateSchema(): Promise<void>;
}
