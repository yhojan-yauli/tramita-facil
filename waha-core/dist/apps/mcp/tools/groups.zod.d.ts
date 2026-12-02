import { z } from 'zod';
export declare const GroupsListInput: z.ZodObject<{
    limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    offset: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    sortBy: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    sortOrder: z.ZodType<import("../../../structures/pagination.dto").SortOrder, unknown, z.core.$ZodTypeInternals<import("../../../structures/pagination.dto").SortOrder, unknown>>;
    exclude: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const GroupsSessionInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const GroupIdInput: z.ZodObject<{
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const GroupCreateInput: z.ZodObject<{
    name: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    participants: z.ZodType<import("@waha/structures/groups.dto").Participant[], unknown, z.core.$ZodTypeInternals<import("@waha/structures/groups.dto").Participant[], unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const GroupJoinInput: z.ZodObject<{
    code: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const GroupPictureInput: z.ZodObject<{
    refresh: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const GroupSetPictureInput: z.ZodObject<{
    file: z.ZodType<import("../../../structures/files.dto").RemoteFile | import("../../../structures/files.dto").BinaryFile, unknown, z.core.$ZodTypeInternals<import("../../../structures/files.dto").RemoteFile | import("../../../structures/files.dto").BinaryFile, unknown>>;
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const GroupDescriptionInput: z.ZodObject<{
    description: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const GroupSubjectInput: z.ZodObject<{
    subject: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const GroupAdminOnlyInput: z.ZodObject<{
    adminsOnly: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const GroupParticipantsInput: z.ZodObject<{
    participants: z.ZodType<import("@waha/structures/groups.dto").Participant[], unknown, z.core.$ZodTypeInternals<import("@waha/structures/groups.dto").Participant[], unknown>>;
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const GroupMembershipApprovalInput: z.ZodObject<{
    newMembersApprovalRequired: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const GroupMemberShareHistoryInput: z.ZodObject<{
    membersCanShareHistory: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const GroupParticipantIdInput: z.ZodObject<{
    session: z.ZodString;
    id: z.ZodString;
    participantId: z.ZodString;
}, z.core.$strip>;
export declare const GroupMemberTagInput: z.ZodObject<{
    session: z.ZodString;
    id: z.ZodString;
    tag: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
