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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupInfo = exports.GroupId = exports.GroupParticipantTag = exports.GroupParticipant = exports.GroupParticipantRole = exports.GroupsPaginationParams = exports.GroupSortField = exports.GroupsListFields = exports.GroupField = exports.JoinGroupResponse = exports.JoinGroupRequest = exports.CreateGroupRequest = exports.GroupMemberTagRequest = exports.SubjectRequest = exports.DescriptionRequest = exports.ParticipantsRequest = exports.GroupJoinRequestResult = exports.GroupJoinRequest = exports.GroupJoinRequestMethod = exports.SettingsMembershipApproval = exports.SettingsMemberShareHistoryMode = exports.SettingsMemberAddMode = exports.SettingsSecurityChangeInfo = exports.Participant = void 0;
exports.NormalizeJoinRequestMethod = NormalizeJoinRequestMethod;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const IsGroupMemberTag_1 = require("../nestjs/validation/IsGroupMemberTag");
const TrimString_1 = require("../nestjs/validation/TrimString");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const pagination_dto_1 = require("./pagination.dto");
class Participant {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String } };
    }
}
exports.Participant = Participant;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        example: '123456789@c.us',
    }),
    __metadata("design:type", String)
], Participant.prototype, "id", void 0);
class SettingsSecurityChangeInfo {
    constructor() {
        this.adminsOnly = true;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { adminsOnly: { required: true, type: () => Boolean, default: true } };
    }
}
exports.SettingsSecurityChangeInfo = SettingsSecurityChangeInfo;
class SettingsMemberAddMode {
    constructor() {
        this.membersCanAddNewMember = true;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { membersCanAddNewMember: { required: true, type: () => Boolean, default: true } };
    }
}
exports.SettingsMemberAddMode = SettingsMemberAddMode;
class SettingsMemberShareHistoryMode {
    constructor() {
        this.membersCanShareHistory = true;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { membersCanShareHistory: { required: true, type: () => Boolean, default: true } };
    }
}
exports.SettingsMemberShareHistoryMode = SettingsMemberShareHistoryMode;
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SettingsMemberShareHistoryMode.prototype, "membersCanShareHistory", void 0);
class SettingsMembershipApproval {
    constructor() {
        this.newMembersApprovalRequired = false;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { newMembersApprovalRequired: { required: true, type: () => Boolean, default: false } };
    }
}
exports.SettingsMembershipApproval = SettingsMembershipApproval;
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SettingsMembershipApproval.prototype, "newMembersApprovalRequired", void 0);
var GroupJoinRequestMethod;
(function (GroupJoinRequestMethod) {
    GroupJoinRequestMethod["INVITE_LINK"] = "invite_link";
    GroupJoinRequestMethod["LINKED_GROUP_JOIN"] = "linked_group_join";
    GroupJoinRequestMethod["NON_ADMIN_ADD"] = "non_admin_add";
})(GroupJoinRequestMethod || (exports.GroupJoinRequestMethod = GroupJoinRequestMethod = {}));
function NormalizeJoinRequestMethod(value) {
    switch (value) {
        case 'InviteLink':
        case GroupJoinRequestMethod.INVITE_LINK:
            return GroupJoinRequestMethod.INVITE_LINK;
        case 'LinkedGroupJoin':
        case GroupJoinRequestMethod.LINKED_GROUP_JOIN:
            return GroupJoinRequestMethod.LINKED_GROUP_JOIN;
        case 'NonAdminAdd':
        case GroupJoinRequestMethod.NON_ADMIN_ADD:
            return GroupJoinRequestMethod.NON_ADMIN_ADD;
        default:
            return null;
    }
}
class GroupJoinRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { requesterId: { required: true, type: () => String }, requesterPn: { required: false, type: () => String, nullable: true }, addedById: { required: true, type: () => String, nullable: true }, parentGroupId: { required: true, type: () => String, nullable: true }, requestMethod: { required: true, type: () => String, nullable: true }, timestamp: { required: true, type: () => Number } };
    }
}
exports.GroupJoinRequest = GroupJoinRequest;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the user requesting to join the group',
        example: '123456789@c.us',
    }),
    __metadata("design:type", String)
], GroupJoinRequest.prototype, "requesterId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Phone number ID of the requester, if known',
        example: '123456789@c.us',
        nullable: true,
        required: false,
    }),
    __metadata("design:type", String)
], GroupJoinRequest.prototype, "requesterPn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the user who created the request',
        example: '123456789@c.us',
        nullable: true,
    }),
    __metadata("design:type", String)
], GroupJoinRequest.prototype, "addedById", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the parent community group, if present',
        example: '123456789@g.us',
        nullable: true,
    }),
    __metadata("design:type", String)
], GroupJoinRequest.prototype, "parentGroupId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'How the request was created, for example non_admin_add, invite_link, or linked_group_join',
        example: 'invite_link',
        nullable: true,
    }),
    __metadata("design:type", String)
], GroupJoinRequest.prototype, "requestMethod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unix timestamp when the request was created',
        example: 1666943582,
    }),
    __metadata("design:type", Number)
], GroupJoinRequest.prototype, "timestamp", void 0);
class GroupJoinRequestResult {
    static _OPENAPI_METADATA_FACTORY() {
        return { requesterId: { required: true, type: () => String, nullable: true }, success: { required: true, type: () => Boolean }, error: { required: false, type: () => Number } };
    }
}
exports.GroupJoinRequestResult = GroupJoinRequestResult;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the participant the action was applied to',
        example: '123456789@c.us',
        nullable: true,
    }),
    __metadata("design:type", String)
], GroupJoinRequestResult.prototype, "requesterId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: true,
    }),
    __metadata("design:type", Boolean)
], GroupJoinRequestResult.prototype, "success", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        example: 404,
    }),
    __metadata("design:type", Number)
], GroupJoinRequestResult.prototype, "error", void 0);
class ParticipantsRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { participants: { required: true, type: () => [require("./groups.dto").Participant] } };
    }
}
exports.ParticipantsRequest = ParticipantsRequest;
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], ParticipantsRequest.prototype, "participants", void 0);
class DescriptionRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { description: { required: true, type: () => String } };
    }
}
exports.DescriptionRequest = DescriptionRequest;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DescriptionRequest.prototype, "description", void 0);
class SubjectRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { subject: { required: true, type: () => String } };
    }
}
exports.SubjectRequest = SubjectRequest;
__decorate([
    (0, class_transformer_1.Transform)(TrimString_1.TrimString),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SubjectRequest.prototype, "subject", void 0);
class GroupMemberTagRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { tag: { required: true, type: () => String, nullable: true } };
    }
}
exports.GroupMemberTagRequest = GroupMemberTagRequest;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Your member tag in the group. Empty or null removes it.',
        example: 'Manager',
        nullable: true,
    }),
    (0, class_transformer_1.Transform)(TrimString_1.TrimString),
    (0, class_validator_1.IsOptional)(),
    (0, IsGroupMemberTag_1.IsGroupMemberTag)(),
    __metadata("design:type", String)
], GroupMemberTagRequest.prototype, "tag", void 0);
class CreateGroupRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, participants: { required: true, type: () => [require("./groups.dto").Participant] } };
    }
}
exports.CreateGroupRequest = CreateGroupRequest;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateGroupRequest.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateGroupRequest.prototype, "participants", void 0);
class JoinGroupRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { code: { required: true, type: () => String } };
    }
}
exports.JoinGroupRequest = JoinGroupRequest;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Group code (123) or url (https://chat.whatsapp.com/123)',
        example: 'https://chat.whatsapp.com/1234567890abcdef',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], JoinGroupRequest.prototype, "code", void 0);
class JoinGroupResponse {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String } };
    }
}
exports.JoinGroupResponse = JoinGroupResponse;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Group ID',
        example: '123@g.us',
    }),
    __metadata("design:type", String)
], JoinGroupResponse.prototype, "id", void 0);
var GroupField;
(function (GroupField) {
    GroupField["NONE"] = "";
    GroupField["PARTICIPANTS"] = "participants";
})(GroupField || (exports.GroupField = GroupField = {}));
class GroupsListFields {
    static _OPENAPI_METADATA_FACTORY() {
        return { exclude: { required: true, type: () => [String] } };
    }
}
exports.GroupsListFields = GroupsListFields;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Exclude fields',
        enum: GroupField,
        isArray: true,
        required: false,
    }),
    (0, class_validator_1.IsEnum)(GroupField, { each: true }),
    __metadata("design:type", Array)
], GroupsListFields.prototype, "exclude", void 0);
var GroupSortField;
(function (GroupSortField) {
    GroupSortField["ID"] = "id";
    GroupSortField["SUBJECT"] = "subject";
})(GroupSortField || (exports.GroupSortField = GroupSortField = {}));
class GroupsPaginationParams extends pagination_dto_1.PaginationParams {
    static _OPENAPI_METADATA_FACTORY() {
        return { sortBy: { required: false, type: () => String } };
    }
}
exports.GroupsPaginationParams = GroupsPaginationParams;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Sort by field',
        enum: GroupSortField,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(GroupSortField),
    __metadata("design:type", String)
], GroupsPaginationParams.prototype, "sortBy", void 0);
var GroupParticipantRole;
(function (GroupParticipantRole) {
    GroupParticipantRole["LEFT"] = "left";
    GroupParticipantRole["PARTICIPANT"] = "participant";
    GroupParticipantRole["ADMIN"] = "admin";
    GroupParticipantRole["SUPERADMIN"] = "superadmin";
})(GroupParticipantRole || (exports.GroupParticipantRole = GroupParticipantRole = {}));
class GroupParticipant {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, pn: { required: false, type: () => String }, role: { required: true, enum: require("./groups.dto").GroupParticipantRole } };
    }
}
exports.GroupParticipant = GroupParticipant;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Member ID in @c.us or @lid format',
        example: '123456789@lid',
    }),
    __metadata("design:type", String)
], GroupParticipant.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Member ID in @c.us format',
        example: '123456789@c.us',
    }),
    __metadata("design:type", String)
], GroupParticipant.prototype, "pn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: GroupParticipantRole.PARTICIPANT,
    }),
    __metadata("design:type", String)
], GroupParticipant.prototype, "role", void 0);
class GroupParticipantTag {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, tag: { required: true, type: () => String, nullable: true }, timestamp: { required: true, type: () => Number, nullable: true } };
    }
}
exports.GroupParticipantTag = GroupParticipantTag;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456789@lid',
    }),
    __metadata("design:type", String)
], GroupParticipantTag.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Member tag the participant set for themselves in the group, null when none',
        example: 'Manager',
        nullable: true,
    }),
    __metadata("design:type", String)
], GroupParticipantTag.prototype, "tag", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unix timestamp of the last tag change, null when none',
        example: 1666943582,
        nullable: true,
    }),
    __metadata("design:type", Number)
], GroupParticipantTag.prototype, "timestamp", void 0);
class GroupId {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String } };
    }
}
exports.GroupId = GroupId;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456789@g.us',
    }),
    __metadata("design:type", String)
], GroupId.prototype, "id", void 0);
class GroupInfo {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, subject: { required: true, type: () => String }, description: { required: true, type: () => String }, participants: { required: true, type: () => [require("./groups.dto").GroupParticipant] }, invite: { required: false, type: () => String }, membersCanAddNewMember: { required: true, type: () => Boolean }, membersCanSendMessages: { required: true, type: () => Boolean }, newMembersApprovalRequired: { required: true, type: () => Boolean } };
    }
}
exports.GroupInfo = GroupInfo;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456789@g.us',
    }),
    __metadata("design:type", String)
], GroupInfo.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Group Name',
    }),
    __metadata("design:type", String)
], GroupInfo.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Group Description',
    }),
    __metadata("design:type", String)
], GroupInfo.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Invite URL',
        example: 'https://chat.whatsapp.com/1234567890abcdef',
    }),
    __metadata("design:type", String)
], GroupInfo.prototype, "invite", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Members can add new members',
    }),
    __metadata("design:type", Boolean)
], GroupInfo.prototype, "membersCanAddNewMember", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Members can send messages to the group',
    }),
    __metadata("design:type", Boolean)
], GroupInfo.prototype, "membersCanSendMessages", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Admin approval required for new members',
    }),
    __metadata("design:type", Boolean)
], GroupInfo.prototype, "newMembersApprovalRequired", void 0);
//# sourceMappingURL=groups.dto.js.map