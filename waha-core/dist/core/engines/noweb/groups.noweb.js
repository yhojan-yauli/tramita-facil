"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToGroupInfo = ToGroupInfo;
exports.ToGroupV2JoinEvent = ToGroupV2JoinEvent;
exports.ToGroupParticipant = ToGroupParticipant;
exports.getParticipantId = getParticipantId;
exports.getParticipantIds = getParticipantIds;
exports.participantsIncludeMe = participantsIncludeMe;
exports.ToGroupV2Participants = ToGroupV2Participants;
exports.ToGroupV2UpdateEvent = ToGroupV2UpdateEvent;
exports.ToGroupJoinRequest = ToGroupJoinRequest;
exports.ToGroupJoinRequestResult = ToGroupJoinRequestResult;
exports.ToGroupV2ParticipantsJoinRequestEvent = ToGroupV2ParticipantsJoinRequestEvent;
exports.ToGroupV2LeaveEvent = ToGroupV2LeaveEvent;
exports.ToGroupParticipantTag = ToGroupParticipantTag;
exports.ToGroupV2ParticipantsTagEvent = ToGroupV2ParticipantsTagEvent;
const session_abc_1 = require("../../abc/session.abc");
const groups_dto_1 = require("../../../structures/groups.dto");
const groups_events_dto_1 = require("../../../structures/groups.events.dto");
const jids_1 = require("../../utils/jids");
const esm_1 = require("../../../vendor/esm");
function ToGroupInfo(group) {
    let participants = undefined;
    if (group.participants && group.participants.length > 0) {
        participants = group.participants.map(ToGroupParticipant);
    }
    return {
        id: group.id,
        subject: group.subject,
        description: group.desc,
        invite: group.inviteCode ? (0, session_abc_1.getGroupInviteLink)(group.inviteCode) : undefined,
        participants: participants,
        membersCanAddNewMember: group.memberAddMode,
        membersCanSendMessages: group.announce,
        newMembersApprovalRequired: group.joinApprovalMode,
    };
}
function ToGroupV2JoinEvent(group) {
    return {
        timestamp: Date.now(),
        group: ToGroupInfo(group),
        _data: group,
    };
}
function ToGroupParticipant(participant) {
    let role = groups_dto_1.GroupParticipantRole.PARTICIPANT;
    if (participant.admin === 'admin') {
        role = groups_dto_1.GroupParticipantRole.ADMIN;
    }
    else if (participant.admin === 'superadmin') {
        role = groups_dto_1.GroupParticipantRole.SUPERADMIN;
    }
    return {
        id: (0, jids_1.toCusFormat)(participant.id),
        pn: (0, jids_1.toCusFormat)(participant.phoneNumber),
        role: role,
    };
}
function getParticipantId(participant) {
    if (typeof participant === 'string') {
        return participant;
    }
    return participant === null || participant === void 0 ? void 0 : participant.id;
}
function getParticipantPn(participant) {
    if (typeof participant === 'string') {
        return (0, jids_1.isPnUser)(participant) ? participant : null;
    }
    return (participant === null || participant === void 0 ? void 0 : participant.phoneNumber) || null;
}
function getParticipantIds(participant) {
    if (typeof participant === 'string') {
        return [participant];
    }
    return [participant === null || participant === void 0 ? void 0 : participant.id, participant === null || participant === void 0 ? void 0 : participant.phoneNumber].filter(Boolean);
}
function participantsIncludeMe(me, participants) {
    const myIds = [me.id, me.lid].filter(Boolean);
    return participants.some((participant) => getParticipantIds(participant).some((id) => myIds.some((meId) => esm_1.default.b.areJidsSameUser(id, meId))));
}
function ToGroupV2Participants(update) {
    let role;
    let type;
    switch (update.action) {
        case 'add':
            role = groups_dto_1.GroupParticipantRole.PARTICIPANT;
            type = groups_events_dto_1.GroupParticipantType.JOIN;
            break;
        case 'remove':
            role = groups_dto_1.GroupParticipantRole.LEFT;
            type = groups_events_dto_1.GroupParticipantType.LEAVE;
            break;
        case 'promote':
            role = groups_dto_1.GroupParticipantRole.ADMIN;
            type = groups_events_dto_1.GroupParticipantType.PROMOTE;
            break;
        case 'demote':
            role = groups_dto_1.GroupParticipantRole.ADMIN;
            type = groups_events_dto_1.GroupParticipantType.DEMOTE;
            break;
    }
    const participants = update.participants.map((item) => {
        const id = getParticipantId(item);
        return {
            id: (0, jids_1.toCusFormat)(id),
            pn: (0, jids_1.toCusFormat)(getParticipantPn(item)),
            role: role,
        };
    });
    return {
        group: {
            id: (0, jids_1.toCusFormat)(update.id),
        },
        type: type,
        timestamp: Date.now(),
        participants: participants,
        _data: update,
    };
}
function ToGroupV2UpdateEvent(group) {
    return {
        timestamp: Date.now(),
        group: ToGroupInfo(group),
        _data: group,
    };
}
function ToGroupJoinRequest(attrs) {
    return {
        requesterId: (0, jids_1.toCusFormat)(attrs.jid),
        requesterPn: (0, jids_1.toCusFormat)(attrs.phone_number) || null,
        addedById: null,
        parentGroupId: null,
        requestMethod: (0, groups_dto_1.NormalizeJoinRequestMethod)(attrs.request_method),
        timestamp: Number(attrs.request_time || attrs.t) || 0,
    };
}
function ToGroupJoinRequestResult(result) {
    const success = result.status === '200';
    let error;
    if (!success) {
        error = Number(result.status) || undefined;
    }
    return {
        requesterId: (0, jids_1.toCusFormat)(result.jid) || null,
        success: success,
        error: error,
    };
}
function ToGroupParticipantsJoinRequestAction(action) {
    switch (action) {
        case 'created':
            return groups_events_dto_1.GroupParticipantsJoinRequestAction.CREATED;
        case 'rejected':
            return groups_events_dto_1.GroupParticipantsJoinRequestAction.REJECTED;
        case 'revoked':
            return groups_events_dto_1.GroupParticipantsJoinRequestAction.REVOKED;
        default:
            return null;
    }
}
function ToGroupV2ParticipantsJoinRequestEvent(update) {
    const action = ToGroupParticipantsJoinRequestAction(update.action);
    if (!action) {
        return null;
    }
    return {
        group: {
            id: (0, jids_1.toCusFormat)(update.id),
        },
        action: action,
        requesterId: (0, jids_1.toCusFormat)(update.participant),
        requesterPn: (0, jids_1.toCusFormat)(update.participantPn) || null,
        requestMethod: (0, groups_dto_1.NormalizeJoinRequestMethod)(update.method),
        timestamp: Date.now(),
        _data: update,
    };
}
function ToGroupV2LeaveEvent(me, update) {
    if (update.action !== 'remove') {
        return null;
    }
    if (!me) {
        return null;
    }
    if (!participantsIncludeMe(me, update.participants)) {
        return null;
    }
    return {
        timestamp: Date.now(),
        group: {
            id: (0, jids_1.toCusFormat)(update.id),
        },
        _data: update,
    };
}
function ToGroupParticipantTag(tag) {
    return {
        id: (0, jids_1.toCusFormat)(tag.memberId),
        tag: tag.tag,
        timestamp: tag.timestamp,
    };
}
function ToGroupV2ParticipantsTagEvent(message) {
    const memberLabel = esm_1.default.b.normalizeMessageContent(message.message)
        .protocolMessage.memberLabel;
    const id = (0, jids_1.toCusFormat)(message.key.participant);
    let pn = (0, jids_1.toCusFormat)(message.key.participantAlt) || null;
    if ((0, jids_1.isPnUser)(message.key.participant)) {
        pn = id;
    }
    const labelTimestamp = Number(memberLabel.labelTimestamp) || 0;
    return {
        group: { id: (0, jids_1.toCusFormat)(message.key.remoteJid) },
        participant: { id: id, pn: pn },
        tag: memberLabel.label || null,
        timestamp: labelTimestamp || Number(message.messageTimestamp),
        _data: message,
    };
}
//# sourceMappingURL=groups.noweb.js.map