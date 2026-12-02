"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const PhoneNumbersAppService_1 = require("./PhoneNumbersAppService");
describe('PhoneNumbersAppService.validate', () => {
    const service = new PhoneNumbersAppService_1.PhoneNumbersAppService(null);
    function validate(rules) {
        return () => service.validate({ config: { rules: rules } });
    }
    it('accepts regexp rules with and without replace', () => {
        expect(validate([
            { regexp: '^52' },
            { regexp: '^52(\\d{10})$', replace: '521$1' },
        ])).not.toThrow();
        expect(() => service.validate({ config: {} })).not.toThrow();
    });
    it('rejects an invalid regexp', () => {
        expect(validate([{ regexp: '(' }])).toThrow(common_1.UnprocessableEntityException);
    });
});
//# sourceMappingURL=PhoneNumbersAppService.test.js.map