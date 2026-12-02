import type { Chat } from '@adiwajshing/baileys';
import { IChatRepository } from '@waha/core/engines/noweb/store/IChatRepository';
import { OverviewFilter } from '@waha/structures/chats.dto';
import { PaginationParams } from '@waha/structures/pagination.dto';
import { MongoRepository } from './MongoRepository';
export declare class MongoChatRepository extends MongoRepository<Chat> implements IChatRepository {
    getAllWithMessages(pagination: PaginationParams, broadcast: boolean, filter?: OverviewFilter, merge?: boolean): Promise<Chat[]>;
}
