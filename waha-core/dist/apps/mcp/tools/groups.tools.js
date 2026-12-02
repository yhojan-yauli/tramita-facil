"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const groups_zod_1 = require("./groups.zod");
class GroupTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async list(_a) {
        var { session } = _a, query = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups`,
            params: query,
        });
    }
    async count({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/count`,
        });
    }
    async refresh({ session }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/refresh`,
        });
    }
    async joinInfo(_a) {
        var { session } = _a, query = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/join-info`,
            params: query,
        });
    }
    async join(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/join`,
            data: body,
        });
    }
    async create(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups`,
            data: body,
        });
    }
    async get({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}`,
        });
    }
    async delete({ session, id }) {
        return this.textRequest({
            method: 'DELETE',
            url: `/api/${session}/groups/${id}`,
        });
    }
    async leave({ session, id }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/${id}/leave`,
        });
    }
    async getPicture(_a) {
        var { session, id } = _a, query = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/picture`,
            params: query,
        });
    }
    async setPicture(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/groups/${id}/picture`,
            data: body,
        });
    }
    async deletePicture({ session, id }) {
        return this.textRequest({
            method: 'DELETE',
            url: `/api/${session}/groups/${id}/picture`,
        });
    }
    async setDescription(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/groups/${id}/description`,
            data: body,
        });
    }
    async setSubject(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/groups/${id}/subject`,
            data: body,
        });
    }
    async getInfoAdminOnly({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/settings/security/info-admin-only`,
        });
    }
    async setInfoAdminOnly(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/groups/${id}/settings/security/info-admin-only`,
            data: body,
        });
    }
    async getMessagesAdminOnly({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/settings/security/messages-admin-only`,
        });
    }
    async setMessagesAdminOnly(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/groups/${id}/settings/security/messages-admin-only`,
            data: body,
        });
    }
    async getMembershipApproval({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/settings/security/membership-approval`,
        });
    }
    async setMembershipApproval(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/groups/${id}/settings/security/membership-approval`,
            data: body,
        });
    }
    async getMemberShareHistory({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/settings/security/member-share-history-mode`,
        });
    }
    async setMemberShareHistory(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/groups/${id}/settings/security/member-share-history-mode`,
            data: body,
        });
    }
    async getJoinRequests({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/participants/join-requests`,
        });
    }
    async approveJoinRequests(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/${id}/participants/join-requests/approve`,
            data: body,
        });
    }
    async rejectJoinRequests(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/${id}/participants/join-requests/reject`,
            data: body,
        });
    }
    async getInviteCode({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/invite-code`,
        });
    }
    async revokeInviteCode({ session, id }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/${id}/invite-code/revoke`,
        });
    }
    async getParticipants({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/participants/v2`,
        });
    }
    async getMemberTags({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/participants/v2/tags`,
        });
    }
    async getMemberTag({ session, id, participantId, }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/participants/v2/tags/${participantId}`,
        });
    }
    async getMyMemberTag({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/groups/${id}/participants/v2/tags/my`,
        });
    }
    async setMyMemberTag(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/groups/${id}/participants/v2/tags/my`,
            data: body,
        });
    }
    async addParticipants(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/${id}/participants/add`,
            data: body,
        });
    }
    async removeParticipants(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/${id}/participants/remove`,
            data: body,
        });
    }
    async promoteToAdmin(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/${id}/admin/promote`,
            data: body,
        });
    }
    async demoteToUser(_a) {
        var { session, id } = _a, body = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/groups/${id}/admin/demote`,
            data: body,
        });
    }
}
exports.GroupTools = GroupTools;
__decorate([
    (0, tool_1.Tool)('groups-list', {
        title: 'List groups',
        description: 'Get all groups for a session',
        inputSchema: groups_zod_1.GroupsListInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "list", null);
__decorate([
    (0, tool_1.Tool)('groups-count', {
        title: 'Count groups',
        description: 'Get the number of groups for a session',
        inputSchema: groups_zod_1.GroupsSessionInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "count", null);
__decorate([
    (0, tool_1.Tool)('groups-refresh', {
        title: 'Refresh groups',
        description: 'Refresh the groups list from the server',
        inputSchema: groups_zod_1.GroupsSessionInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "refresh", null);
__decorate([
    (0, tool_1.Tool)('groups-join-info', {
        title: 'Get group join info',
        description: 'Get info about a group before joining via invite code or link',
        inputSchema: groups_zod_1.GroupJoinInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "joinInfo", null);
__decorate([
    (0, tool_1.Tool)('groups-join', {
        title: 'Join group',
        description: 'Join a group via invite code or invite link',
        inputSchema: groups_zod_1.GroupJoinInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "join", null);
__decorate([
    (0, tool_1.Tool)('groups-create', {
        title: 'Create group',
        description: 'Create a new WhatsApp group',
        inputSchema: groups_zod_1.GroupCreateInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "create", null);
__decorate([
    (0, tool_1.Tool)('groups-get', {
        title: 'Get group',
        description: 'Get group information by ID',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "get", null);
__decorate([
    (0, tool_1.Tool)('groups-delete', {
        title: 'Delete group',
        description: 'Delete a WhatsApp group',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "delete", null);
__decorate([
    (0, tool_1.Tool)('groups-leave', {
        title: 'Leave group',
        description: 'Leave a WhatsApp group',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "leave", null);
__decorate([
    (0, tool_1.Tool)('groups-get-picture', {
        title: 'Get group picture',
        description: 'Get the group profile picture URL',
        inputSchema: groups_zod_1.GroupPictureInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getPicture", null);
__decorate([
    (0, tool_1.Tool)('groups-set-picture', {
        title: 'Set group picture',
        description: 'Set the group profile picture',
        inputSchema: groups_zod_1.GroupSetPictureInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "setPicture", null);
__decorate([
    (0, tool_1.Tool)('groups-delete-picture', {
        title: 'Delete group picture',
        description: 'Remove the group profile picture',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "deletePicture", null);
__decorate([
    (0, tool_1.Tool)('groups-set-description', {
        title: 'Set group description',
        description: 'Update the group description',
        inputSchema: groups_zod_1.GroupDescriptionInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "setDescription", null);
__decorate([
    (0, tool_1.Tool)('groups-set-subject', {
        title: 'Set group subject',
        description: 'Update the group name/subject',
        inputSchema: groups_zod_1.GroupSubjectInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "setSubject", null);
__decorate([
    (0, tool_1.Tool)('groups-get-info-admin-only', {
        title: 'Get info-admin-only setting',
        description: 'Get whether only admins can edit group info',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getInfoAdminOnly", null);
__decorate([
    (0, tool_1.Tool)('groups-set-info-admin-only', {
        title: 'Set info-admin-only setting',
        description: 'Allow only admins to edit group info (title, description, photo)',
        inputSchema: groups_zod_1.GroupAdminOnlyInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "setInfoAdminOnly", null);
__decorate([
    (0, tool_1.Tool)('groups-get-messages-admin-only', {
        title: 'Get messages-admin-only setting',
        description: 'Get whether only admins can send messages in the group',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getMessagesAdminOnly", null);
__decorate([
    (0, tool_1.Tool)('groups-set-messages-admin-only', {
        title: 'Set messages-admin-only setting',
        description: 'Allow only admins to send messages in the group',
        inputSchema: groups_zod_1.GroupAdminOnlyInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "setMessagesAdminOnly", null);
__decorate([
    (0, tool_1.Tool)('groups-get-membership-approval', {
        title: 'Get membership approval setting',
        description: 'Get whether admin approval is required for users requesting to join the group',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getMembershipApproval", null);
__decorate([
    (0, tool_1.Tool)('groups-set-membership-approval', {
        title: 'Set membership approval setting',
        description: 'Enable or disable admin approval for users requesting to join the group',
        inputSchema: groups_zod_1.GroupMembershipApprovalInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "setMembershipApproval", null);
__decorate([
    (0, tool_1.Tool)('groups-get-member-share-history', {
        title: 'Get member share history setting',
        description: 'Get whether all members or only admins can share message history with new members',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getMemberShareHistory", null);
__decorate([
    (0, tool_1.Tool)('groups-set-member-share-history', {
        title: 'Set member share history setting',
        description: 'Allow all members or only admins to share message history with new members',
        inputSchema: groups_zod_1.GroupMemberShareHistoryInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "setMemberShareHistory", null);
__decorate([
    (0, tool_1.Tool)('groups-get-join-requests', {
        title: 'Get pending requests to join the group',
        description: 'Get pending requests to join the group',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getJoinRequests", null);
__decorate([
    (0, tool_1.Tool)('groups-approve-join-requests', {
        title: 'Approve pending requests to join the group',
        description: 'Approve pending requests to join the group',
        inputSchema: groups_zod_1.GroupParticipantsInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "approveJoinRequests", null);
__decorate([
    (0, tool_1.Tool)('groups-reject-join-requests', {
        title: 'Reject pending requests to join the group',
        description: 'Reject pending requests to join the group',
        inputSchema: groups_zod_1.GroupParticipantsInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "rejectJoinRequests", null);
__decorate([
    (0, tool_1.Tool)('groups-get-invite-code', {
        title: 'Get group invite code',
        description: 'Get the invite code for a group',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getInviteCode", null);
__decorate([
    (0, tool_1.Tool)('groups-revoke-invite-code', {
        title: 'Revoke group invite code',
        description: 'Invalidate the current invite code and generate a new one',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "revokeInviteCode", null);
__decorate([
    (0, tool_1.Tool)('groups-get-participants', {
        title: 'Get group participants',
        description: 'Get the list of group participants with roles',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getParticipants", null);
__decorate([
    (0, tool_1.Tool)('groups-get-member-tags', {
        title: 'Get group member tags',
        description: 'Get the tags participants set for themselves in the group. Only members with a tag are listed.',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getMemberTags", null);
__decorate([
    (0, tool_1.Tool)('groups-get-member-tag', {
        title: 'Get group member tag',
        description: 'Get the member tag of one participant in the group. Returns tag: null when the participant has no tag.',
        inputSchema: groups_zod_1.GroupParticipantIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getMemberTag", null);
__decorate([
    (0, tool_1.Tool)('groups-get-my-member-tag', {
        title: 'Get my group member tag',
        description: 'Get your own member tag in the group. Returns tag: null when you have no tag.',
        inputSchema: groups_zod_1.GroupIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "getMyMemberTag", null);
__decorate([
    (0, tool_1.Tool)('groups-set-my-member-tag', {
        title: 'Set my group member tag',
        description: 'Set your own member tag in the group (2-30 characters). Empty or null tag removes it.',
        inputSchema: groups_zod_1.GroupMemberTagInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "setMyMemberTag", null);
__decorate([
    (0, tool_1.Tool)('groups-add-participants', {
        title: 'Add participants',
        description: 'Add participants to a group',
        inputSchema: groups_zod_1.GroupParticipantsInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "addParticipants", null);
__decorate([
    (0, tool_1.Tool)('groups-remove-participants', {
        title: 'Remove participants',
        description: 'Remove participants from a group',
        inputSchema: groups_zod_1.GroupParticipantsInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "removeParticipants", null);
__decorate([
    (0, tool_1.Tool)('groups-promote-to-admin', {
        title: 'Promote to admin',
        description: 'Promote participants to group admin',
        inputSchema: groups_zod_1.GroupParticipantsInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "promoteToAdmin", null);
__decorate([
    (0, tool_1.Tool)('groups-demote-to-user', {
        title: 'Demote to user',
        description: 'Demote admin participants back to regular users',
        inputSchema: groups_zod_1.GroupParticipantsInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GroupTools.prototype, "demoteToUser", null);
//# sourceMappingURL=groups.tools.js.map