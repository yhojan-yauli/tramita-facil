import type { Chat } from '@adiwajshing/baileys';
import { IChatRepository } from '@waha/core/engines/noweb/store/IChatRepository';
import { SqlChatMethods } from '@waha/core/engines/noweb/store/sql/SqlChatMethods';
import { NOWEBPsqlKVRepository } from '@waha/core/engines/noweb/store/psql/NOWEBPsqlKVRepository';
import { OverviewFilter } from '@waha/structures/chats.dto';
import { PaginationParams } from '@waha/structures/pagination.dto';
import { KnexPaginator } from '@waha/utils/Paginator';
declare class ChatPaginator extends KnexPaginator {
    indexes: string[];
}
export declare class PsqlChatRepository extends NOWEBPsqlKVRepository<Chat> implements IChatRepository {
    protected Paginator: typeof ChatPaginator;
    get schema(): import("../../../../storage/Schema").Schema;
    get methods(): SqlChatMethods;
    getAllWithMessages(pagination: PaginationParams, broadcast: boolean, filter?: OverviewFilter, merge?: boolean): Promise<Chat[]>;
}
export {};
