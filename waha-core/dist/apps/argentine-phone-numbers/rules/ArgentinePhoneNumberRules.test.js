"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ArgentinePhoneNumberRules_1 = require("./ArgentinePhoneNumberRules");
describe('ArgentinePhoneNumberRules', () => {
    const rules = (0, ArgentinePhoneNumberRules_1.ArgentinePhoneNumberRules)();
    function resolve(digits) {
        var _a;
        const rule = rules.find((r) => r.matches(digits));
        return (_a = rule === null || rule === void 0 ? void 0 : rule.resolve(digits)) !== null && _a !== void 0 ? _a : null;
    }
    it.each([
        ['541112345678', ['541112345678', '5491112345678']],
        ['5491112345678', ['5491112345678', '541112345678']],
        ['543511234567', ['543511234567', '5493511234567']],
        ['5492920123456', ['5492920123456', '542920123456']],
    ])('keeps the supplied form first for %s', (digits, expected) => {
        expect(resolve(digits)).toEqual({ candidates: expected, fallback: digits });
    });
    it.each([
        '0111512345678',
        '1112345678',
        '91112345678',
        '54111512345678',
        '548001234567',
        '54911123',
        '54911123456789',
        '5511912345678',
        '',
    ])('does not match %s', (digits) => {
        expect(resolve(digits)).toBeNull();
    });
});
//# sourceMappingURL=ArgentinePhoneNumberRules.test.js.map