"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneNumbersGowsPlugin = void 0;
const PhoneNumbersCorePlugin_1 = require("./PhoneNumbersCorePlugin");
class PhoneNumbersGowsPlugin extends PhoneNumbersCorePlugin_1.PhoneNumbersCorePlugin {
    async lookupKnownChatId(candidates) {
        for (const candidate of candidates) {
            try {
                const { lid, pn } = await this.session.findLIDByPhoneNumber(candidate);
                if (lid && lid.split('@')[0]) {
                    return pn;
                }
            }
            catch (error) {
                this.logger.debug(`LID map lookup failed for candidate '${candidate}': ${error}`);
            }
        }
        return null;
    }
}
exports.PhoneNumbersGowsPlugin = PhoneNumbersGowsPlugin;
//# sourceMappingURL=PhoneNumbersGowsPlugin.js.map