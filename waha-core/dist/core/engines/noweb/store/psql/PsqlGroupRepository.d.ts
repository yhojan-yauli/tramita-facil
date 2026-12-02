import type { GroupMetadata } from '@adiwajshing/baileys/lib/Types/GroupMetadata';
import { IGroupRepository } from '@waha/core/engines/noweb/store/IGroupRepository';
import { KnexPaginator } from '@waha/utils/Paginator';
import { NOWEBPsqlKVRepository } from './NOWEBPsqlKVRepository';
declare class Paginator extends KnexPaginator {
    indexes: string[];
}
export declare class PsqlGroupRepository extends NOWEBPsqlKVRepository<GroupMetadata> implements IGroupRepository {
    protected Paginator: typeof Paginator;
    get schema(): import("../../../../storage/Schema").Schema;
}
export {};
