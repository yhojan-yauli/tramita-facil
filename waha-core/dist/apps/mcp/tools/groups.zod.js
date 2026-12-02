"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupMemberTagInput = exports.GroupParticipantIdInput = exports.GroupMemberShareHistoryInput = exports.GroupMembershipApprovalInput = exports.GroupParticipantsInput = exports.GroupAdminOnlyInput = exports.GroupSubjectInput = exports.GroupDescriptionInput = exports.GroupSetPictureInput = exports.GroupPictureInput = exports.GroupJoinInput = exports.GroupCreateInput = exports.GroupIdInput = exports.GroupsSessionInput = exports.GroupsListInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const groups_dto_1 = require("../../../structures/groups.dto");
const chats_dto_1 = require("../../../structures/chats.dto");
const profile_dto_1 = require("../../../structures/profile.dto");
const SessionField = zod_1.z.string().describe('Session name');
const GroupIdField = zod_1.z.string().describe('Group ID (e.g. 123456789@g.us)');
exports.GroupsListInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.GroupsPaginationParams)
    .merge((0, DtoToZod_1.DtoToZod)(groups_dto_1.GroupsListFields))
    .extend({ session: SessionField });
exports.GroupsSessionInput = zod_1.z.object({ session: SessionField });
exports.GroupIdInput = zod_1.z.object({
    session: SessionField,
    id: GroupIdField,
});
exports.GroupCreateInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.CreateGroupRequest).extend({
    session: SessionField,
});
exports.GroupJoinInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.JoinGroupRequest).extend({
    session: SessionField,
});
exports.GroupPictureInput = (0, DtoToZod_1.DtoToZod)(chats_dto_1.ChatPictureQuery).extend({
    session: SessionField,
    id: GroupIdField,
});
exports.GroupSetPictureInput = (0, DtoToZod_1.DtoToZod)(profile_dto_1.ProfilePictureRequest).extend({
    session: SessionField,
    id: GroupIdField,
});
exports.GroupDescriptionInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.DescriptionRequest).extend({
    session: SessionField,
    id: GroupIdField,
});
exports.GroupSubjectInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.SubjectRequest).extend({
    session: SessionField,
    id: GroupIdField,
});
exports.GroupAdminOnlyInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.SettingsSecurityChangeInfo).extend({
    session: SessionField,
    id: GroupIdField,
});
exports.GroupParticipantsInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.ParticipantsRequest).extend({
    session: SessionField,
    id: GroupIdField,
});
exports.GroupMembershipApprovalInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.SettingsMembershipApproval).extend({
    session: SessionField,
    id: GroupIdField,
});
exports.GroupMemberShareHistoryInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.SettingsMemberShareHistoryMode).extend({
    session: SessionField,
    id: GroupIdField,
});
exports.GroupParticipantIdInput = exports.GroupIdInput.extend({
    participantId: zod_1.z
        .string()
        .describe('Participant ID as reported in messages and participants (e.g. 123456789@lid or 123456789@c.us)'),
});
exports.GroupMemberTagInput = (0, DtoToZod_1.DtoToZod)(groups_dto_1.GroupMemberTagRequest).extend({
    session: SessionField,
    id: GroupIdField,
    tag: zod_1.z
        .string()
        .nullable()
        .optional()
        .describe('Your member tag in the group (2-30 characters). Empty or null removes it.'),
});
//# sourceMappingURL=groups.zod.js.map