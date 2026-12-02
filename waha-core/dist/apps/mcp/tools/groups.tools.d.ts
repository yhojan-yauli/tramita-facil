import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { GroupAdminOnlyInput, GroupCreateInput, GroupDescriptionInput, GroupIdInput, GroupJoinInput, GroupMembershipApprovalInput, GroupMemberShareHistoryInput, GroupMemberTagInput, GroupParticipantIdInput, GroupParticipantsInput, GroupPictureInput, GroupsListInput, GroupsSessionInput, GroupSetPictureInput, GroupSubjectInput } from '@waha/apps/mcp/tools/groups.zod';
export declare class GroupTools extends McpController {
    constructor(api: WAHASelf);
    list({ session, ...query }: z.infer<typeof GroupsListInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    count({ session }: z.infer<typeof GroupsSessionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    refresh({ session }: z.infer<typeof GroupsSessionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    joinInfo({ session, ...query }: z.infer<typeof GroupJoinInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    join({ session, ...body }: z.infer<typeof GroupJoinInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    create({ session, ...body }: z.infer<typeof GroupCreateInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    get({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    delete({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    leave({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getPicture({ session, id, ...query }: z.infer<typeof GroupPictureInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setPicture({ session, id, ...body }: z.infer<typeof GroupSetPictureInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    deletePicture({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setDescription({ session, id, ...body }: z.infer<typeof GroupDescriptionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setSubject({ session, id, ...body }: z.infer<typeof GroupSubjectInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getInfoAdminOnly({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setInfoAdminOnly({ session, id, ...body }: z.infer<typeof GroupAdminOnlyInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getMessagesAdminOnly({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setMessagesAdminOnly({ session, id, ...body }: z.infer<typeof GroupAdminOnlyInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getMembershipApproval({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setMembershipApproval({ session, id, ...body }: z.infer<typeof GroupMembershipApprovalInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getMemberShareHistory({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setMemberShareHistory({ session, id, ...body }: z.infer<typeof GroupMemberShareHistoryInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getJoinRequests({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    approveJoinRequests({ session, id, ...body }: z.infer<typeof GroupParticipantsInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    rejectJoinRequests({ session, id, ...body }: z.infer<typeof GroupParticipantsInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getInviteCode({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    revokeInviteCode({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getParticipants({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getMemberTags({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getMemberTag({ session, id, participantId, }: z.infer<typeof GroupParticipantIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getMyMemberTag({ session, id }: z.infer<typeof GroupIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setMyMemberTag({ session, id, ...body }: z.infer<typeof GroupMemberTagInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    addParticipants({ session, id, ...body }: z.infer<typeof GroupParticipantsInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    removeParticipants({ session, id, ...body }: z.infer<typeof GroupParticipantsInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    promoteToAdmin({ session, id, ...body }: z.infer<typeof GroupParticipantsInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    demoteToUser({ session, id, ...body }: z.infer<typeof GroupParticipantsInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
