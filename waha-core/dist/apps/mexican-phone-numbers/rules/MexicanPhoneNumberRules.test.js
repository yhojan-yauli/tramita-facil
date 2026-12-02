"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const MexicanPhoneNumberRules_1 = require("./MexicanPhoneNumberRules");
describe('MexicanPhoneNumberRules', () => {
    const rules = (0, MexicanPhoneNumberRules_1.MexicanPhoneNumberRules)();
    function resolve(digits) {
        var _a;
        const rule = rules.find((r) => r.matches(digits));
        return (_a = rule === null || rule === void 0 ? void 0 : rule.resolve(digits)) !== null && _a !== void 0 ? _a : null;
    }
    it.each([
        ['525512345678', ['525512345678', '5215512345678']],
        ['5215512345678', ['5215512345678', '525512345678']],
        ['523312345678', ['523312345678', '5213312345678']],
        ['5216641234567', ['5216641234567', '526641234567']],
    ])('keeps the supplied form first for %s', (digits, expected) => {
        expect(resolve(digits)).toEqual({ candidates: expected, fallback: digits });
    });
    it.each([
        '5512345678',
        '0445512345678',
        '52551234567',
        '525512345678901',
        '521551234567',
        '5491112345678',
        '5511912345678',
        '',
    ])('does not match %s', (digits) => {
        expect(resolve(digits)).toBeNull();
    });
});
//# sourceMappingURL=MexicanPhoneNumberRules.test.js.map