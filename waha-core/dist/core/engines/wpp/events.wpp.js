"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WppPresenceToPresence = WppPresenceToPresence;
exports.WppParticipantsToGroupV2Participants = WppParticipantsToGroupV2Participants;
exports.WppParticipantsIsMyJoin = WppParticipantsIsMyJoin;
exports.WppParticipantsIsMyLeave = WppParticipantsIsMyLeave;
exports.WppParticipantsToGroupV2Leave = WppParticipantsToGroupV2Leave;
exports.WppReactionToMessageReaction = WppReactionToMessageReaction;
exports.WppGp2ToGroupV2Update = WppGp2ToGroupV2Update;
exports.WppGp2ToGroupV2ParticipantsJoinRequest = WppGp2ToGroupV2ParticipantsJoinRequest;
exports.WppUpdateLabelToAssociations = WppUpdateLabelToAssociations;
const jids_1 = require("../../utils/jids");
const ids_1 = require("../../utils/ids");
const enums_dto_1 = require("../../../structures/enums.dto");
const groups_dto_1 = require("../../../structures/groups.dto");
const groups_events_dto_1 = require("../../../structures/groups.events.dto");
const WppTypes_1 = require("./WppTypes");
function presenceStateToWAHA(state, isOnline) {
    switch (state) {
        case 'available':
            return enums_dto_1.WAHAPresenceStatus.ONLINE;
        case 'composing':
        case 'typing':
            return enums_dto_1.WAHAPresenceStatus.TYPING;
        case 'recording':
            return enums_dto_1.WAHAPresenceStatus.RECORDING;
        case 'unavailable':
            return enums_dto_1.WAHAPresenceStatus.OFFLINE;
        default:
            return isOnline ? enums_dto_1.WAHAPresenceStatus.ONLINE : enums_dto_1.WAHAPresenceStatus.OFFLINE;
    }
}
function WppPresenceToPresence(data) {
    var _a;
    const chatId = (0, jids_1.toCusFormat)(data.id);
    if (data.isGroup && ((_a = data.participants) === null || _a === void 0 ? void 0 : _a.length)) {
        return {
            id: chatId,
            presences: data.participants.map((p) => ({
                participant: (0, jids_1.toCusFormat)(p.id),
                lastKnownPresence: presenceStateToWAHA(p.state),
                lastSeen: null,
            })),
        };
    }
    return {
        id: chatId,
        presences: [
            {
                participant: chatId,
                lastKnownPresence: presenceStateToWAHA(data.state, data.isOnline),
                lastSeen: null,
            },
        ],
    };
}
function WppParticipantsToGroupV2Participants(data) {
    let type;
    let role;
    switch (data.action) {
        case WppTypes_1.WppParticipantAction.ADD:
        case WppTypes_1.WppParticipantAction.JOIN:
            type = groups_events_dto_1.GroupParticipantType.JOIN;
            role = groups_dto_1.GroupParticipantRole.PARTICIPANT;
            break;
        case WppTypes_1.WppParticipantAction.REMOVE:
        case WppTypes_1.WppParticipantAction.LEAVE:
        case WppTypes_1.WppParticipantAction.LEAVER:
            type = groups_events_dto_1.GroupParticipantType.LEAVE;
            role = groups_dto_1.GroupParticipantRole.LEFT;
            break;
        case WppTypes_1.WppParticipantAction.PROMOTE:
            type = groups_events_dto_1.GroupParticipantType.PROMOTE;
            role = groups_dto_1.GroupParticipantRole.ADMIN;
            break;
        case WppTypes_1.WppParticipantAction.DEMOTE:
            type = groups_events_dto_1.GroupParticipantType.DEMOTE;
            role = groups_dto_1.GroupParticipantRole.PARTICIPANT;
            break;
        default:
            return null;
    }
    const group = { id: (0, jids_1.toCusFormat)(data.groupId) };
    const participants = data.who.map((id) => ({
        id: id,
        pn: (0, jids_1.isPnUser)(id) ? id : null,
        role: role,
    }));
    return {
        group: group,
        type: type,
        timestamp: Math.floor(Date.now() / 1000),
        participants: participants,
        _data: data,
    };
}
function WppParticipantsIsMyJoin(data, me) {
    const joinActions = [WppTypes_1.WppParticipantAction.ADD, WppTypes_1.WppParticipantAction.JOIN];
    if (!joinActions.includes(data.action))
        return false;
    return data.who.some((id) => id === (me === null || me === void 0 ? void 0 : me.id) || id === (me === null || me === void 0 ? void 0 : me.lid));
}
function WppParticipantsIsMyLeave(data, me) {
    const leaveActions = [
        WppTypes_1.WppParticipantAction.REMOVE,
        WppTypes_1.WppParticipantAction.LEAVE,
        WppTypes_1.WppParticipantAction.LEAVER,
    ];
    if (!leaveActions.includes(data.action))
        return false;
    return data.who.some((id) => id === (me === null || me === void 0 ? void 0 : me.id) || id === (me === null || me === void 0 ? void 0 : me.lid));
}
function WppParticipantsToGroupV2Leave(data) {
    return {
        timestamp: Math.floor(Date.now() / 1000),
        group: { id: (0, jids_1.toCusFormat)(data.groupId) },
        _data: data,
    };
}
function WppReactionToMessageReaction(data) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    const raw = data;
    const sender = (_f = (_e = (_b = (_a = raw.sender) === null || _a === void 0 ? void 0 : _a._serialized) !== null && _b !== void 0 ? _b : (_d = (_c = raw.sender) === null || _c === void 0 ? void 0 : _c.toString) === null || _d === void 0 ? void 0 : _d.call(_c)) !== null && _e !== void 0 ? _e : raw.sender) !== null && _f !== void 0 ? _f : '';
    const remote = (0, jids_1.toCusFormat)((_h = (_g = raw.id) === null || _g === void 0 ? void 0 : _g.remote) !== null && _h !== void 0 ? _h : '');
    const isGroup = remote.includes('@g.us');
    const from = sender ? (0, jids_1.toCusFormat)(sender) : isGroup ? '' : remote;
    const participant = sender ? (0, jids_1.toCusFormat)(sender) : isGroup ? '' : remote;
    const id = (0, ids_1.SerializeMsgKey)(data.id);
    const messageId = (0, ids_1.SerializeMsgKey)(data.msgId);
    return {
        id: id,
        from: from,
        fromMe: (_k = (_j = raw.id) === null || _j === void 0 ? void 0 : _j.fromMe) !== null && _k !== void 0 ? _k : false,
        source: null,
        participant: participant,
        to: remote,
        timestamp: data.timestamp,
        reaction: {
            text: (_l = data.reactionText) !== null && _l !== void 0 ? _l : '',
            messageId: messageId,
        },
        _data: data,
    };
}
function WppGp2ToGroupV2Update(msg) {
    const id = (0, jids_1.toCusFormat)(msg.chatId);
    const group = { id: id };
    if (msg.subtype === 'subject') {
        group.subject = msg.body;
    }
    else if (msg.subtype === 'description') {
        group.description = msg.body;
    }
    else {
        return null;
    }
    return {
        timestamp: msg.timestamp,
        group: group,
        _data: msg,
    };
}
function WppGp2ToGroupV2ParticipantsJoinRequest(msg) {
    if (msg.subtype !== 'membership_approval_request') {
        return null;
    }
    if (!msg.chatId || !msg.author) {
        return null;
    }
    return {
        group: {
            id: (0, jids_1.toCusFormat)(msg.chatId),
        },
        action: groups_events_dto_1.GroupParticipantsJoinRequestAction.CREATED,
        requesterId: (0, jids_1.toCusFormat)(msg.author),
        timestamp: msg.timestamp,
        _data: msg,
    };
}
function WppUpdateLabelToAssociations(data) {
    var _a, _b, _c, _d;
    const chat = data.chat;
    const chatId = (_d = (_c = (_b = (_a = chat === null || chat === void 0 ? void 0 : chat.id) === null || _a === void 0 ? void 0 : _a._serialized) !== null && _b !== void 0 ? _b : chat === null || chat === void 0 ? void 0 : chat.id) !== null && _c !== void 0 ? _c : chat) !== null && _d !== void 0 ? _d : '';
    return data.ids.map((labelId, i) => {
        var _a, _b;
        return ({
            labelId: labelId,
            label: ((_b = (_a = data.labels) === null || _a === void 0 ? void 0 : _a[i]) !== null && _b !== void 0 ? _b : null),
            chatId: (0, jids_1.toCusFormat)(chatId),
        });
    });
}
//# sourceMappingURL=events.wpp.js.map