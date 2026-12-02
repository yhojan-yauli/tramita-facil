import { GroupMemberTag, INowebGroupMemberTagsRepository } from '@waha/core/engines/noweb/store/INowebGroupMemberTagsRepository';
import { MongoRepository } from './MongoRepository';
export declare class MongoGroupMemberTagsRepository extends MongoRepository<GroupMemberTag> implements INowebGroupMemberTagsRepository {
    getAllByGroup(groupId: string): Promise<GroupMemberTag[]>;
    deleteByGroup(groupId: string): Promise<void>;
}
