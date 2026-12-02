"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatWootAppNotFoundError = exports.UnknownJIDFormat = exports.PhoneNumberNotFoundInWhatsAppError = exports.ChatIDNotFoundForContactError = void 0;
class ChatIDNotFoundForContactError extends Error {
    constructor(sender) {
        super('Chat ID not found');
        this.sender = sender;
    }
}
exports.ChatIDNotFoundForContactError = ChatIDNotFoundForContactError;
class PhoneNumberNotFoundInWhatsAppError extends Error {
    constructor(phone) {
        super(`Phone number not found in WhatsApp: ${phone}`);
        this.phone = phone;
    }
}
exports.PhoneNumberNotFoundInWhatsAppError = PhoneNumberNotFoundInWhatsAppError;
class UnknownJIDFormat extends Error {
    constructor(jid) {
        super(`WhatsApp Chat ID is not recognized: ${jid}`);
        this.jid = jid;
    }
}
exports.UnknownJIDFormat = UnknownJIDFormat;
class ChatWootAppNotFoundError extends Error {
    constructor(appId) {
        super(`Chatwoot app not found or disabled: ${appId}`);
        this.appId = appId;
    }
}
exports.ChatWootAppNotFoundError = ChatWootAppNotFoundError;
//# sourceMappingURL=errors.js.map