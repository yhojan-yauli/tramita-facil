"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MexicanPhoneNumberRules = MexicanPhoneNumberRules;
const RegexpPhoneNumberRule_1 = require("../../phone-numbers/rules/RegexpPhoneNumberRule");
function MexicanPhoneNumberRules() {
    return [
        new RegexpPhoneNumberRule_1.RegexpPhoneNumberRule('^52([2-9]\\d{9})$', '521$1'),
        new RegexpPhoneNumberRule_1.RegexpPhoneNumberRule('^521(\\d{10})$', '52$1'),
    ];
}
//# sourceMappingURL=MexicanPhoneNumberRules.js.map