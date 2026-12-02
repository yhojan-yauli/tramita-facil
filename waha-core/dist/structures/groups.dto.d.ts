import { PaginationParams } from './pagination.dto';
export declare class Participant {
    id: string;
}
export declare class SettingsSecurityChangeInfo {
    adminsOnly: boolean;
}
export declare class SettingsMemberAddMode {
    membersCanAddNewMember: boolean;
}
export declare class SettingsMemberShareHistoryMode {
    membersCanShareHistory: boolean;
}
export declare class SettingsMembershipApproval {
    newMembersApprovalRequired: boolean;
}
export declare enum GroupJoinRequestMethod {
    INVITE_LINK = "invite_link",
    LINKED_GROUP_JOIN = "linked_group_join",
    NON_ADMIN_ADD = "non_admin_add"
}
export declare function NormalizeJoinRequestMethod(value: string | null | undefined): GroupJoinRequestMethod | null;
export declare class GroupJoinRequest {
    requesterId: string;
    requesterPn?: string | null;
    addedById: string | null;
    parentGroupId: string | null;
    requestMethod: string | null;
    timestamp: number;
}
export declare class GroupJoinRequestResult {
    requesterId: string | null;
    success: boolean;
    error?: number;
}
export declare class ParticipantsRequest {
    participants: Array<Participant>;
}
export declare class DescriptionRequest {
    description: string;
}
export declare class SubjectRequest {
    subject: string;
}
export declare class GroupMemberTagRequest {
    tag: string | null;
}
export declare class CreateGroupRequest {
    name: string;
    participants: Array<Participant>;
}
export declare class JoinGroupRequest {
    code: string;
}
export declare class JoinGroupResponse {
    id: string;
}
export declare enum GroupField {
    NONE = "",
    PARTICIPANTS = "participants"
}
export declare class GroupsListFields {
    exclude: string[];
}
export declare enum GroupSortField {
    ID = "id",
    SUBJECT = "subject"
}
export declare class GroupsPaginationParams extends PaginationParams {
    sortBy?: string;
}
export declare enum GroupParticipantRole {
    LEFT = "left",
    PARTICIPANT = "participant",
    ADMIN = "admin",
    SUPERADMIN = "superadmin"
}
export declare class GroupParticipant {
    id: string;
    pn?: string;
    role: GroupParticipantRole;
}
export declare class GroupParticipantTag {
    id: string;
    tag: string | null;
    timestamp: number | null;
}
export declare class GroupId {
    id: string;
}
export declare class GroupInfo {
    id: string;
    subject: string;
    description: string;
    participants: GroupParticipant[];
    invite?: string;
    membersCanAddNewMember: boolean;
    membersCanSendMessages: boolean;
    newMembersApprovalRequired: boolean;
}
