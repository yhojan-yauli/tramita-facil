import { PsqlStore } from '@waha/core/storage/psql/PsqlStore';
import Knex from 'knex';
import { Logger } from 'pino';
import { WPPStore } from './WPPStore';
export declare class WPPPsqlStore implements WPPStore {
    private readonly logger;
    private readonly repository;
    constructor(knex: Knex.Knex, logger: Logger);
    static build(store: PsqlStore, sessionName: string, logger: Logger): Promise<WPPPsqlStore>;
    private init;
    sessionExists(sessionName: string): Promise<boolean>;
    load(sessionName: string): Promise<Buffer | null>;
    save(sessionName: string, data: Buffer): Promise<void>;
    delete(sessionName: string): Promise<void>;
    private getFilename;
}
