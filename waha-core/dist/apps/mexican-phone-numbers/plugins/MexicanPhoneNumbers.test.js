"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const MexicanPhoneNumberRules_1 = require("../rules/MexicanPhoneNumberRules");
const testing_1 = require("../../phone-numbers/plugins/testing");
function buildPlugin(config = {}) {
    return (0, testing_1.buildPlugin)({
        config: config,
        rules: (0, MexicanPhoneNumberRules_1.MexicanPhoneNumberRules)(),
    });
}
describe('MexicanPhoneNumbers', () => {
    it('uses the supplied form when it exists, without checking the other one', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, { numberExists: true, chatId: '525512345678@c.us' });
        const resolved = await (0, testing_1.resolveChat)(session, '+525512345678');
        expect(resolved).toBe('525512345678@c.us');
        expect(session.checkNumberStatus).toHaveBeenCalledTimes(1);
        expect(session.checkNumberStatus).toHaveBeenCalledWith({
            phone: '525512345678',
            session: 'test',
        });
    });
    it('tries the form with 1 after the supplied one is absent, keeps a LID answer', async () => {
        const { session } = buildPlugin();
        session.checkNumberStatus = jest
            .fn()
            .mockResolvedValueOnce({ numberExists: false })
            .mockResolvedValueOnce({ numberExists: true, chatId: '123456@lid' });
        const resolved = await (0, testing_1.resolveChat)(session, '525512345678@c.us');
        expect(resolved).toBe('123456@lid');
        expect(session.checkNumberStatus).toHaveBeenLastCalledWith({
            phone: '5215512345678',
            session: 'test',
        });
        expect(await (0, testing_1.resolveChat)(session, '5215512345678@c.us')).toBe('123456@lid');
        expect(session.checkNumberStatus).toHaveBeenCalledTimes(2);
    });
    it('tries the form without 1 as the fallback', async () => {
        const { session } = buildPlugin();
        session.checkNumberStatus = jest
            .fn()
            .mockResolvedValueOnce({ numberExists: false })
            .mockResolvedValueOnce({
            numberExists: true,
            chatId: '523312345678@c.us',
        });
        const resolved = await (0, testing_1.resolveChat)(session, '5213312345678@c.us');
        expect(resolved).toBe('523312345678@c.us');
    });
    it('prefers the pn when the engine answers with both pn and a LID', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '123@lid',
            pn: '5215512345678@c.us',
        });
        expect(await (0, testing_1.resolveChat)(session, '525512345678@c.us')).toBe('5215512345678@c.us');
    });
    it('soft mode keeps the supplied form when both are absent, strict rejects', async () => {
        const soft = buildPlugin();
        (0, testing_1.stubLookup)(soft.session, { numberExists: false });
        expect(await (0, testing_1.resolveChat)(soft.session, '525512345678@c.us')).toBe('525512345678@c.us');
        expect(soft.session.checkNumberStatus).toHaveBeenCalledTimes(2);
        const strict = buildPlugin({ strict: true });
        (0, testing_1.stubLookup)(strict.session, { numberExists: false });
        await expect((0, testing_1.resolveChat)(strict.session, '525512345678@c.us')).rejects.toThrow(common_1.UnprocessableEntityException);
    });
    it('leaves numbers without the country code and other countries untouched', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, { numberExists: false });
        expect(await (0, testing_1.resolveChat)(session, '5512345678@c.us')).toBe('5512345678@c.us');
        expect(await (0, testing_1.resolveChat)(session, '5511912345678@c.us')).toBe('5511912345678@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
    });
});
//# sourceMappingURL=MexicanPhoneNumbers.test.js.map