import { GroupMemberTag, INowebGroupMemberTagsRepository } from '@waha/core/engines/noweb/store/INowebGroupMemberTagsRepository';
import { NOWEBSqlite3KVRepository } from './NOWEBSqlite3KVRepository';
export declare class Sqlite3GroupMemberTagsRepository extends NOWEBSqlite3KVRepository<GroupMemberTag> implements INowebGroupMemberTagsRepository {
    get schema(): import("../../../../storage/Schema").Schema;
    getAllByGroup(groupId: string): Promise<GroupMemberTag[]>;
    deleteByGroup(groupId: string): Promise<void>;
}
