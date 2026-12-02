import Knex from 'knex';
import { Logger } from 'pino';
import { Store } from 'whatsapp-web.js';
interface Options {
    session: string;
    path?: string;
}
export declare class WebJSPsqlAuth implements Store {
    private knex;
    private logger;
    private repository;
    constructor(knex: Knex.Knex, logger: Logger);
    sessionExists(options: Options): Promise<boolean>;
    delete(options: Options): Promise<any>;
    save(options: Options): Promise<any>;
    extract(options: Options): Promise<void>;
    init(): Promise<void>;
    private getAuthFileName;
    close(): Promise<void>;
}
export {};
