import { IMessagesRepository } from '@waha/core/engines/noweb/store/IMessagesRepository';
import { SqlMessagesMethods } from '@waha/core/engines/noweb/store/sql/SqlMessagesMethods';
import { GetChatMessagesFilter } from '@waha/structures/chats.dto';
import { PaginationParams } from '@waha/structures/pagination.dto';
import { NOWEBPsqlKVRepository } from './NOWEBPsqlKVRepository';
import { INowebLidPNRepository } from '@waha/core/engines/noweb/store/INowebLidPNRepository';
import Knex from 'knex';
export declare class PsqlMessagesRepository extends NOWEBPsqlKVRepository<any> implements IMessagesRepository {
    private readonly lidRepository;
    constructor(knex: Knex.Knex, lidRepository: INowebLidPNRepository);
    get schema(): import("../../../../storage/Schema").Schema;
    get methods(): SqlMessagesMethods;
    get metadata(): Map<any, any>;
    upsert(messages: any[]): Promise<void>;
    getAllByJid(jid: string, filter: GetChatMessagesFilter, pagination: PaginationParams, merge?: boolean): Promise<any[]>;
    getByJidById(jid: string, id: string, merge?: boolean): Promise<any>;
    updateByJidAndId(jid: string, id: string, update: any): Promise<boolean>;
    deleteByJidByIds(jid: string, ids: string[]): Promise<void>;
    deleteAllByJid(jid: string): Promise<void>;
}
