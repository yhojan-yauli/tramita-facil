"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArgentinePhoneNumberRules = ArgentinePhoneNumberRules;
const RegexpPhoneNumberRule_1 = require("../../phone-numbers/rules/RegexpPhoneNumberRule");
function ArgentinePhoneNumberRules() {
    return [
        new RegexpPhoneNumberRule_1.RegexpPhoneNumberRule('^54([1-3]\\d{9})$', '549$1'),
        new RegexpPhoneNumberRule_1.RegexpPhoneNumberRule('^549([1-3]\\d{9})$', '54$1'),
    ];
}
//# sourceMappingURL=ArgentinePhoneNumberRules.js.map