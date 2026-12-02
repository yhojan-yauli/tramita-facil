"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShouldProcessAckInChatWoot = ShouldProcessAckInChatWoot;
exports.ShouldMarkAsReadInChatWoot = ShouldMarkAsReadInChatWoot;
const wa_1 = require("../../../../utils/wa");
const enums_dto_1 = require("../../../../structures/enums.dto");
const jids_1 = require("../../../../core/utils/jids");
const waha_1 = require("../../waha");
const ACKS_TO_PROCESS = new Set([
    enums_dto_1.WAMessageAck.DEVICE,
    enums_dto_1.WAMessageAck.READ,
    enums_dto_1.WAMessageAck.PLAYED,
]);
function ShouldProcessAckInChatWoot(event) {
    const chatId = waha_1.EngineHelper.ChatID(event.payload);
    if (!(0, wa_1.isJidCusFormat)(chatId) && !(0, jids_1.isLidUser)(chatId)) {
        return false;
    }
    const payload = event.payload;
    if (!ACKS_TO_PROCESS.has(payload.ack)) {
        return false;
    }
    if (!payload.fromMe) {
        return false;
    }
    return true;
}
function ShouldMarkAsReadInChatWoot(event) {
    if (!ShouldProcessAckInChatWoot(event)) {
        return false;
    }
    const ack = event.payload.ack;
    return ack === enums_dto_1.WAMessageAck.READ || ack === enums_dto_1.WAMessageAck.PLAYED;
}
//# sourceMappingURL=message.ack.utils.js.map