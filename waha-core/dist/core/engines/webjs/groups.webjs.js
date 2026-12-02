"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToGroupMembershipApprovalRequired = ToGroupMembershipApprovalRequired;
exports.ToGroupJoinRequest = ToGroupJoinRequest;
exports.ToGroupJoinRequestResults = ToGroupJoinRequestResults;
exports.ToGroupV2ParticipantsJoinRequestEvent = ToGroupV2ParticipantsJoinRequestEvent;
exports.ToGroupV2JoinEvent = ToGroupV2JoinEvent;
exports.getParticipants = getParticipants;
exports.ToGroupV2LeaveEvent = ToGroupV2LeaveEvent;
exports.ToGroupV2UpdateEvent = ToGroupV2UpdateEvent;
exports.ToGroupV2ParticipantsEvent = ToGroupV2ParticipantsEvent;
exports.ToGroupParticipantTag = ToGroupParticipantTag;
exports.ToGroupV2ParticipantsTagEvent = ToGroupV2ParticipantsTagEvent;
const groups_dto_1 = require("../../../structures/groups.dto");
const groups_events_dto_1 = require("../../../structures/groups.events.dto");
const jids_1 = require("../../utils/jids");
const serialized_1 = require("../../utils/serialized");
function ToGroupInfo(group, invite, participants = []) {
    const groupMetadata = group.groupMetadata;
    const info = {
        id: (0, serialized_1.GetSerialized)(group.id),
        subject: group.name,
        description: group.description,
        invite: invite,
        membersCanAddNewMember: groupMetadata.memberAddMode === 'all_member_add',
        membersCanSendMessages: groupMetadata.announce,
        newMembersApprovalRequired: ToGroupMembershipApprovalRequired(groupMetadata.membershipApprovalMode),
        participants: participants,
    };
    return info;
}
function ToGroupMembershipApprovalRequired(value) {
    return value === true || value === 1;
}
function ToGroupJoinRequest(request) {
    const requesterId = (0, serialized_1.GetSerialized)(request.id);
    if (!requesterId) {
        throw new Error('Unable to serialize group membership requester ID');
    }
    return {
        requesterId: requesterId,
        addedById: (0, serialized_1.GetSerialized)(request.addedBy),
        parentGroupId: (0, serialized_1.GetSerialized)(request.parentGroupId),
        requestMethod: (0, groups_dto_1.NormalizeJoinRequestMethod)(request.requestMethod),
        timestamp: request.t,
    };
}
function ToGroupJoinRequestResults(result) {
    var _a;
    let requesterIds;
    if (Array.isArray(result.requesterId)) {
        requesterIds = result.requesterId;
    }
    else {
        requesterIds = [(_a = result.requesterId) !== null && _a !== void 0 ? _a : null];
    }
    return requesterIds.map((requesterId) => ({
        requesterId: requesterId,
        success: !result.error,
        error: result.error,
    }));
}
function ToGroupV2ParticipantsJoinRequestEvent(notification) {
    if (!notification.chatId || !notification.author) {
        return null;
    }
    return {
        group: {
            id: notification.chatId,
        },
        action: groups_events_dto_1.GroupParticipantsJoinRequestAction.CREATED,
        requesterId: notification.author,
        timestamp: notification.timestamp,
        _data: notification,
    };
}
async function ToGroupV2JoinEvent(client, me, notification) {
    if (!notification.recipientIds.includes(me)) {
        return null;
    }
    const group = await client.getChatById(notification.id.remote);
    const invite = await group.getInviteCode();
    const participants = getParticipants(group.participants);
    const info = ToGroupInfo(group, invite, participants);
    return {
        timestamp: notification.timestamp,
        group: info,
        _data: notification,
    };
}
function getParticipants(participants) {
    return participants.map((participant) => {
        let role = groups_dto_1.GroupParticipantRole.PARTICIPANT;
        if (participant.isSuperAdmin) {
            role = groups_dto_1.GroupParticipantRole.SUPERADMIN;
        }
        else if (participant.isAdmin) {
            role = groups_dto_1.GroupParticipantRole.ADMIN;
        }
        const participantId = (0, serialized_1.GetSerialized)(participant.id);
        return {
            id: participantId,
            pn: (0, jids_1.isPnUser)(participantId) ? participantId : null,
            role: role,
        };
    });
}
function ToGroupV2LeaveEvent(me, notification) {
    if (!notification.recipientIds.includes(me)) {
        return null;
    }
    const group = {
        id: notification.id.remote,
    };
    return {
        timestamp: notification.timestamp,
        group: group,
        _data: notification,
    };
}
async function ToGroupV2UpdateEvent(client, notification) {
    const group = await client.getChatById(notification.id.remote);
    const invite = await group.getInviteCode();
    const info = ToGroupInfo(group, invite, undefined);
    return {
        group: info,
        timestamp: notification.timestamp,
        _data: notification,
    };
}
function ToGroupV2ParticipantsEvent(notification) {
    let type;
    let role;
    if (['add', 'invite', 'linked_group_join'].includes(notification.type)) {
        type = groups_events_dto_1.GroupParticipantType.JOIN;
        role = groups_dto_1.GroupParticipantRole.PARTICIPANT;
    }
    else if (['remove', 'leave'].includes(notification.type)) {
        type = groups_events_dto_1.GroupParticipantType.LEAVE;
        role = groups_dto_1.GroupParticipantRole.LEFT;
    }
    else if (['promote'].includes(notification.type)) {
        type = groups_events_dto_1.GroupParticipantType.PROMOTE;
        role = groups_dto_1.GroupParticipantRole.ADMIN;
    }
    else if (['demote'].includes(notification.type)) {
        type = groups_events_dto_1.GroupParticipantType.DEMOTE;
        role = groups_dto_1.GroupParticipantRole.PARTICIPANT;
    }
    else {
        return null;
    }
    const participants = notification.recipientIds.map((id) => {
        return {
            id: id,
            pn: (0, jids_1.isPnUser)(id) ? id : null,
            role: role,
        };
    });
    const group = {
        id: notification.id.remote,
    };
    return {
        group: group,
        type: type,
        timestamp: notification.timestamp,
        participants: participants,
        _data: notification,
    };
}
function ToGroupParticipantTag(tag) {
    return {
        id: tag.id,
        tag: tag.tag,
        timestamp: tag.timestamp,
    };
}
function ToGroupV2ParticipantsTagEvent(data) {
    return {
        group: { id: data.group },
        participant: { id: data.participant, pn: data.pn },
        tag: data.tag,
        timestamp: data.timestamp,
        _data: data,
    };
}
//# sourceMappingURL=groups.webjs.js.map