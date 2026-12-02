import { PsqlKVRepository } from '@waha/core/storage/psql/PsqlKVRepository';
import Knex from 'knex';
declare class AuthData {
    id: string;
    data: any;
}
export declare class PsqlNowebAuthRepository extends PsqlKVRepository<AuthData> {
    constructor(knex: Knex.Knex);
    get schema(): import("../../../../storage/Schema").Schema;
    get migrations(): string[];
    saveCreds(data: any): Promise<void>;
    getCreds(): Promise<any>;
    private getDbId;
    saveCategory(category: string, id: string, data: any): Promise<void>;
    getCategory(category: string, id: string): Promise<any>;
    protected stringify(data: any): string;
    parse(row: any): any;
}
export {};
