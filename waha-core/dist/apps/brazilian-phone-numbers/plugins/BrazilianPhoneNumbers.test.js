"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const BrazilianPhoneNumberRule_1 = require("../rules/BrazilianPhoneNumberRule");
const PhoneNumbersGowsPlugin_1 = require("../../phone-numbers/plugins/PhoneNumbersGowsPlugin");
const PhoneNumbersNowebPlugin_1 = require("../../phone-numbers/plugins/PhoneNumbersNowebPlugin");
const testing_1 = require("../../phone-numbers/plugins/testing");
function buildPlugin(options = {}) {
    return (0, testing_1.buildPlugin)(Object.assign(Object.assign({}, options), { rules: [new BrazilianPhoneNumberRule_1.BrazilianPhoneNumberRule()] }));
}
describe('BrazilianPhoneNumbers - wid.chat', () => {
    it('resolves and caches the canonical phone when the engine answers with a PN', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '558591203123@c.us',
        });
        const first = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        const second = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(first).toBe('558591203123@c.us');
        expect(second).toBe('558591203123@c.us');
        expect(session.checkNumberStatus).toHaveBeenCalledTimes(1);
        expect(session.checkNumberStatus).toHaveBeenCalledWith({
            phone: '558591203123',
            session: 'test',
        });
    });
    it('prefers the pn form when the engine answers with both pn and a LID', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '77820596330581@lid',
            pn: '558591203123@c.us',
        });
        const resolved = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(resolved).toBe('558591203123@c.us');
    });
    it('caches a LID answer as-is instead of stapling a phone suffix on it', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '77820596330581@lid',
        });
        const first = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        const second = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(first).toBe('77820596330581@lid');
        expect(second).toBe('77820596330581@lid');
        expect(session.checkNumberStatus).toHaveBeenCalledTimes(1);
    });
    it('reuses the cache across both forms of the same number', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '558591203123@c.us',
        });
        const wrongForm = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        const rightForm = await (0, testing_1.resolveChat)(session, '558591203123@c.us');
        expect(wrongForm).toBe('558591203123@c.us');
        expect(rightForm).toBe('558591203123@c.us');
        expect(session.checkNumberStatus).toHaveBeenCalledTimes(1);
    });
    it('shares one in-flight lookup between concurrent sends (single-flight)', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '558591203123@c.us',
        });
        const [first, second] = await Promise.all([
            (0, testing_1.resolveChat)(session, '5585991203123@c.us'),
            (0, testing_1.resolveChat)(session, '558591203123@c.us'),
        ]);
        expect(first).toBe('558591203123@c.us');
        expect(second).toBe('558591203123@c.us');
        expect(session.checkNumberStatus).toHaveBeenCalledTimes(1);
    });
    it('rewrites a dialed toll-free (0800) to the stored form, no lookup', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, { numberExists: false });
        expect(await (0, testing_1.resolveChat)(session, '08000464636@c.us')).toBe('558000464636@c.us');
        expect(await (0, testing_1.resolveChat)(session, '5508000464636@c.us')).toBe('558000464636@c.us');
        expect(await (0, testing_1.resolveChat)(session, '558000464636@c.us')).toBe('558000464636@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
    });
    it('applies the static 9th-digit rule for DDD below the lookup range, no lookup', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, { numberExists: false });
        const resolved = await (0, testing_1.resolveChat)(session, '551198765432@c.us');
        expect(resolved).toBe('5511998765432@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
    });
    it('leaves numbers of other countries untouched', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, { numberExists: false });
        const resolved = await (0, testing_1.resolveChat)(session, '12132132130@c.us');
        expect(resolved).toBe('12132132130@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
    });
    it('passes recursion-sensitive methods through untouched', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, { numberExists: false });
        const viaCheck = await (0, testing_1.resolveChat)(session, '5585991203123@c.us', 'checkNumberStatus');
        const viaLidMap = await (0, testing_1.resolveChat)(session, '5585991203123@c.us', 'findLIDByPhoneNumber');
        expect(viaCheck).toBe('5585991203123@c.us');
        expect(viaLidMap).toBe('5585991203123@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
    });
    it('resolves non-send methods locally only - no lookup, cache still honored', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '558591203123@c.us',
        });
        const cold = await (0, testing_1.resolveChat)(session, '5585991203123@c.us', 'startTyping');
        expect(cold).toBe('5585991203123@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
        await (0, testing_1.resolveChat)(session, '5585991203123@c.us', 'sendText');
        const warm = await (0, testing_1.resolveChat)(session, '5585991203123@c.us', 'startTyping');
        expect(warm).toBe('558591203123@c.us');
        expect(session.checkNumberStatus).toHaveBeenCalledTimes(1);
    });
    it('throws 422 for a malformed number on send, passes it through otherwise', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, { numberExists: false });
        await expect((0, testing_1.resolveChat)(session, '55859912@c.us')).rejects.toThrow(common_1.UnprocessableEntityException);
        const readOp = await (0, testing_1.resolveChat)(session, '55859912@c.us', 'getPresence');
        expect(readOp).toBe('55859912@c.us');
    });
    it('soft mode: sends the best-guess when the number is confirmed not to exist', async () => {
        const { session } = buildPlugin();
        (0, testing_1.stubLookup)(session, { numberExists: false });
        const resolved = await (0, testing_1.resolveChat)(session, '558591203123@c.us');
        expect(resolved).toBe('558591203123@c.us');
        expect(session.checkNumberStatus).toHaveBeenCalledTimes(2);
    });
    it('strict mode: rejects a confirmed-nonexistent number and caches the negative', async () => {
        const { session } = buildPlugin({ config: { strict: true } });
        (0, testing_1.stubLookup)(session, { numberExists: false });
        await expect((0, testing_1.resolveChat)(session, '5585991203123@c.us')).rejects.toThrow(common_1.UnprocessableEntityException);
        const lookups = session.checkNumberStatus.mock.calls.length;
        await expect((0, testing_1.resolveChat)(session, '5585991203123@c.us')).rejects.toThrow(common_1.UnprocessableEntityException);
        expect(session.checkNumberStatus).toHaveBeenCalledTimes(lookups);
        const readOp = await (0, testing_1.resolveChat)(session, '5585991203123@c.us', 'getPresence');
        expect(readOp).toBe('5585991203123@c.us');
    });
    it('sends as-is without caching when the lookup fails', async () => {
        const { session } = buildPlugin();
        session.checkNumberStatus = jest.fn(async () => {
            throw new Error('engine down');
        });
        const resolved = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(resolved).toBe('5585991203123@c.us');
        const lookups = session.checkNumberStatus.mock.calls.length;
        await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(session.checkNumberStatus.mock.calls.length).toBeGreaterThan(lookups);
    });
    it('lookup: false disables the WhatsApp tier', async () => {
        const { session } = buildPlugin({ config: { lookup: false } });
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '558591203123@c.us',
        });
        const resolved = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(resolved).toBe('5585991203123@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
    });
});
describe('BrazilianPhoneNumbers - wid.mention', () => {
    it('resolves mentions best-effort and never breaks the send', async () => {
        const { session } = buildPlugin({ config: { strict: true } });
        (0, testing_1.stubLookup)(session, { numberExists: false });
        const mention = await session.hooks.wid.mention.promise('5585991203123@c.us', 'sendText');
        expect(mention).toBe('5585991203123@c.us');
    });
});
describe('BrazilianPhoneNumbers - persistent cache tier', () => {
    function buildRepository() {
        return {
            get: jest.fn().mockResolvedValue(null),
            setMany: jest.fn().mockResolvedValue(undefined),
        };
    }
    it('serves a persisted resolution without any lookup and warms the memory tier', async () => {
        const repository = buildRepository();
        repository.get.mockResolvedValue({
            key: '5585991203123',
            chatId: '558591203123@c.us',
            verified: true,
            resolvedAt: new Date(),
        });
        const { session } = buildPlugin({ repository: repository });
        (0, testing_1.stubLookup)(session, { numberExists: false });
        const first = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        const second = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(first).toBe('558591203123@c.us');
        expect(second).toBe('558591203123@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
        expect(repository.get).toHaveBeenCalledTimes(1);
    });
    it('persists verified resolutions under both forms of the number', async () => {
        const repository = buildRepository();
        const { session } = buildPlugin({ repository: repository });
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '558591203123@c.us',
        });
        await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(repository.setMany).toHaveBeenCalledTimes(1);
        const [keys, chatId, verified] = repository.setMany.mock.calls[0];
        expect([...keys].sort()).toEqual(['558591203123', '5585991203123']);
        expect(chatId).toBe('558591203123@c.us');
        expect(verified).toBe(true);
    });
    it('does not persist best-guesses or static-rule rewrites', async () => {
        const repository = buildRepository();
        const { session } = buildPlugin({ repository: repository });
        (0, testing_1.stubLookup)(session, { numberExists: false });
        await (0, testing_1.resolveChat)(session, '551198765432@c.us');
        await (0, testing_1.resolveChat)(session, '558591203123@c.us');
        expect(repository.setMany).not.toHaveBeenCalled();
    });
    it('resolves normally when the persistent tier errors out', async () => {
        const repository = buildRepository();
        repository.get.mockRejectedValue(new Error('db down'));
        const { session } = buildPlugin({ repository: repository });
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '558591203123@c.us',
        });
        const resolved = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(resolved).toBe('558591203123@c.us');
    });
});
describe('BrazilianPhoneNumbers GOWS - local LID map tier', () => {
    it('resolves via the LID map with no WhatsApp lookup', async () => {
        const { session } = buildPlugin({ pluginClass: PhoneNumbersGowsPlugin_1.PhoneNumbersGowsPlugin });
        (0, testing_1.stubLookup)(session, { numberExists: false });
        session.findLIDByPhoneNumber = jest.fn(async (phone) => {
            if (phone === '558591203123') {
                return { lid: '77820596330581@lid', pn: '558591203123@c.us' };
            }
            return { lid: null, pn: null };
        });
        const resolved = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(resolved).toBe('558591203123@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
    });
    it('falls through to the WhatsApp lookup for unknown numbers', async () => {
        const { session } = buildPlugin({ pluginClass: PhoneNumbersGowsPlugin_1.PhoneNumbersGowsPlugin });
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '5585991203123@c.us',
        });
        session.findLIDByPhoneNumber = jest.fn(async () => {
            return { lid: null, pn: null };
        });
        const resolved = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(resolved).toBe('5585991203123@c.us');
        expect(session.checkNumberStatus).toHaveBeenCalled();
    });
});
describe('BrazilianPhoneNumbers NOWEB - local contact store tier', () => {
    it('resolves via the contact store with no WhatsApp lookup', async () => {
        const { session } = buildPlugin({ pluginClass: PhoneNumbersNowebPlugin_1.PhoneNumbersNowebPlugin });
        (0, testing_1.stubLookup)(session, { numberExists: false });
        session.store = {
            getContactById: jest.fn(async (jid) => {
                if (jid === '558591203123@s.whatsapp.net') {
                    return { id: '558591203123@s.whatsapp.net' };
                }
                return null;
            }),
        };
        const resolved = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(resolved).toBe('558591203123@c.us');
        expect(session.checkNumberStatus).not.toHaveBeenCalled();
    });
    it('falls through to the WhatsApp lookup when the store has no match', async () => {
        const { session } = buildPlugin({ pluginClass: PhoneNumbersNowebPlugin_1.PhoneNumbersNowebPlugin });
        (0, testing_1.stubLookup)(session, {
            numberExists: true,
            chatId: '558591203123@c.us',
        });
        session.store = {
            getContactById: jest.fn(async () => null),
        };
        const resolved = await (0, testing_1.resolveChat)(session, '5585991203123@c.us');
        expect(resolved).toBe('558591203123@c.us');
        expect(session.checkNumberStatus).toHaveBeenCalled();
    });
});
//# sourceMappingURL=BrazilianPhoneNumbers.test.js.map