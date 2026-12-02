"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractPhoneDigits = extractPhoneDigits;
exports.shouldSkipPhoneNormalization = shouldSkipPhoneNormalization;
const jids_1 = require("../../../core/utils/jids");
function extractPhoneDigits(value) {
    var _a;
    if (!value) {
        return '';
    }
    const local = (_a = value.split('@')[0]) !== null && _a !== void 0 ? _a : value;
    return local.split(':')[0].replace(/\D/g, '');
}
function shouldSkipPhoneNormalization(chatId) {
    if (!chatId) {
        return true;
    }
    if ((0, jids_1.isJidGroup)(chatId)) {
        return true;
    }
    if ((0, jids_1.isJidBroadcast)(chatId)) {
        return true;
    }
    if ((0, jids_1.isLidUser)(chatId)) {
        return true;
    }
    if ((0, jids_1.isJidNewsletter)(chatId)) {
        return true;
    }
    if ((0, jids_1.isJidMetaAI)(chatId)) {
        return true;
    }
    if (chatId === 'me') {
        return true;
    }
    return false;
}
//# sourceMappingURL=phone.js.map