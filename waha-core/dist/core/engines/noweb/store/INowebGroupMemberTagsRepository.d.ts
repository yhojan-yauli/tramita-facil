export declare class GroupMemberTag {
    id: string;
    groupId: string;
    memberId: string;
    tag: string;
    timestamp: number;
}
export declare function GroupMemberTagId(groupId: string, memberId: string): string;
export interface INowebGroupMemberTagsRepository {
    getById(id: string): Promise<GroupMemberTag | null>;
    getAllByGroup(groupId: string): Promise<GroupMemberTag[]>;
    upsertOne(tag: GroupMemberTag): Promise<void>;
    upsertMany(tags: GroupMemberTag[]): Promise<void>;
    deleteById(id: string): Promise<void>;
    deleteByGroup(groupId: string): Promise<void>;
}
