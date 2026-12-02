"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegexpPhoneNumberRule = void 0;
class RegexpPhoneNumberRule {
    constructor(regexp, replace = null) {
        if (typeof regexp === 'string') {
            regexp = new RegExp(regexp);
        }
        this.regexp = regexp;
        this.replace = replace;
    }
    matches(digits) {
        return this.regexp.test(digits);
    }
    resolve(digits) {
        const candidates = [digits];
        if (this.replace !== null) {
            candidates.push(digits.replace(this.regexp, this.replace));
        }
        return { candidates: [...new Set(candidates)], fallback: digits };
    }
}
exports.RegexpPhoneNumberRule = RegexpPhoneNumberRule;
//# sourceMappingURL=RegexpPhoneNumberRule.js.map