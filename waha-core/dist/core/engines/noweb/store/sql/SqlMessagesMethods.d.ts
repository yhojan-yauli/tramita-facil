import { SqlKVRepository } from '@waha/core/storage/sql/SqlKVRepository';
import { GetChatMessagesFilter } from '@waha/structures/chats.dto';
import { PaginationParams } from '@waha/structures/pagination.dto';
import { INowebLidPNRepository } from '../INowebLidPNRepository';
export declare class SqlMessagesMethods {
    private repository;
    private lidRepository?;
    constructor(repository: SqlKVRepository<any>, lidRepository?: INowebLidPNRepository);
    upsert(messages: any[]): Promise<void>;
    getAllByJid(jid: string, filter: GetChatMessagesFilter, pagination: PaginationParams, merge?: boolean): Promise<any[]>;
    getByJidById(jid: string, id: string, merge?: boolean): Promise<any>;
    updateByJidAndId(jid: string, id: string, update: any): Promise<boolean>;
    deleteByJidByIds(jid: string, ids: string[]): Promise<void>;
    deleteAllByJid(jid: string): Promise<void>;
    private applyPnJidFilter;
    private resolvePnJid;
}
