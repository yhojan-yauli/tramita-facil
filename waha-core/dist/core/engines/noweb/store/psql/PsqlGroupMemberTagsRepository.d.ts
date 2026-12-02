import { GroupMemberTag, INowebGroupMemberTagsRepository } from '@waha/core/engines/noweb/store/INowebGroupMemberTagsRepository';
import { NOWEBPsqlKVRepository } from './NOWEBPsqlKVRepository';
export declare class PsqlGroupMemberTagsRepository extends NOWEBPsqlKVRepository<GroupMemberTag> implements INowebGroupMemberTagsRepository {
    get schema(): import("../../../../storage/Schema").Schema;
    getAllByGroup(groupId: string): Promise<GroupMemberTag[]>;
    deleteByGroup(groupId: string): Promise<void>;
}
