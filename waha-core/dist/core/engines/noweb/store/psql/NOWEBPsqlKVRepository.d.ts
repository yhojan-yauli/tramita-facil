import { PsqlKVRepository } from '@waha/core/storage/psql/PsqlKVRepository';
export declare function sanitizeJsonUnicode(str: string): string;
export declare class NOWEBPsqlKVRepository<Entity> extends PsqlKVRepository<Entity> {
    protected stringify(data: any): string;
    parse(row: any): any;
    protected dump(entity: Entity): {};
}
