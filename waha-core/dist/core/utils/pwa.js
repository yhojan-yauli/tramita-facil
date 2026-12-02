"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsEditedMessage = IsEditedMessage;
exports.IsGroupMemberTagMessage = IsGroupMemberTagMessage;
exports.IsSecretEncryptedMessageEdit = IsSecretEncryptedMessageEdit;
exports.IsHistorySyncNotification = IsHistorySyncNotification;
exports.getContextInfo = getContextInfo;
const baileys_1 = require("@adiwajshing/baileys");
const esm_1 = require("../../vendor/esm");
function IsEditedMessage(message) {
    var _a, _b;
    message = (0, baileys_1.normalizeMessageContent)(message);
    if (!message) {
        return false;
    }
    if (((_a = message === null || message === void 0 ? void 0 : message.protocolMessage) === null || _a === void 0 ? void 0 : _a.type) !==
        baileys_1.proto.Message.ProtocolMessage.Type.MESSAGE_EDIT) {
        return false;
    }
    if (((_b = message === null || message === void 0 ? void 0 : message.protocolMessage) === null || _b === void 0 ? void 0 : _b.editedMessage) == null) {
        return false;
    }
    return true;
}
function IsGroupMemberTagMessage(message) {
    var _a, _b;
    message = (0, baileys_1.normalizeMessageContent)(message);
    if (!message) {
        return false;
    }
    if (((_a = message === null || message === void 0 ? void 0 : message.protocolMessage) === null || _a === void 0 ? void 0 : _a.type) !==
        baileys_1.proto.Message.ProtocolMessage.Type.GROUP_MEMBER_LABEL_CHANGE) {
        return false;
    }
    if (((_b = message === null || message === void 0 ? void 0 : message.protocolMessage) === null || _b === void 0 ? void 0 : _b.memberLabel) == null) {
        return false;
    }
    return true;
}
function IsSecretEncryptedMessageEdit(message) {
    const sem = message === null || message === void 0 ? void 0 : message.secretEncryptedMessage;
    if (!sem) {
        return false;
    }
    return (sem.secretEncType ===
        baileys_1.proto.Message.SecretEncryptedMessage.SecretEncType.MESSAGE_EDIT);
}
function IsHistorySyncNotification(message) {
    var _a, _b;
    message = (0, baileys_1.normalizeMessageContent)(message);
    if (!message) {
        return false;
    }
    if (((_a = message === null || message === void 0 ? void 0 : message.protocolMessage) === null || _a === void 0 ? void 0 : _a.type) !==
        baileys_1.proto.Message.ProtocolMessage.Type.HISTORY_SYNC_NOTIFICATION) {
        return false;
    }
    if (((_b = message === null || message === void 0 ? void 0 : message.protocolMessage) === null || _b === void 0 ? void 0 : _b.historySyncNotification) == null) {
        return false;
    }
    return true;
}
function getContextInfo(protoMessage) {
    const type = esm_1.default.b.getContentType(protoMessage);
    const message = protoMessage[type];
    return message === null || message === void 0 ? void 0 : message.contextInfo;
}
//# sourceMappingURL=pwa.js.map