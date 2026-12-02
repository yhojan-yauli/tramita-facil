import type { Contact } from '@adiwajshing/baileys';
import { IContactRepository } from '@waha/core/engines/noweb/store/IContactRepository';
import { KnexPaginator } from '@waha/utils/Paginator';
import { NOWEBPsqlKVRepository } from './NOWEBPsqlKVRepository';
declare class ContactPaginator extends KnexPaginator {
    indexes: string[];
}
export declare class PsqlContactRepository extends NOWEBPsqlKVRepository<Contact> implements IContactRepository {
    protected Paginator: typeof ContactPaginator;
    get schema(): import("../../../../storage/Schema").Schema;
}
export {};
