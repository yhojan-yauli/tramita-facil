"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneNumbersNowebPlugin = void 0;
const PhoneNumbersCorePlugin_1 = require("./PhoneNumbersCorePlugin");
const jids_1 = require("../../../core/utils/jids");
class PhoneNumbersNowebPlugin extends PhoneNumbersCorePlugin_1.PhoneNumbersCorePlugin {
    async lookupKnownChatId(candidates) {
        const session = this.session;
        const store = session.store;
        if (!store) {
            return null;
        }
        for (const candidate of candidates) {
            const jid = (0, jids_1.toJID)(candidate);
            const contact = await store.getContactById(jid).catch(() => null);
            if (contact === null || contact === void 0 ? void 0 : contact.id) {
                return (0, jids_1.toCusFormat)(contact.id);
            }
        }
        return null;
    }
}
exports.PhoneNumbersNowebPlugin = PhoneNumbersNowebPlugin;
//# sourceMappingURL=PhoneNumbersNowebPlugin.js.map