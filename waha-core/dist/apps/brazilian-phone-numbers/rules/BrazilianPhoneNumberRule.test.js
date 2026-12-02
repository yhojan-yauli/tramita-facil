"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const phone_1 = require("../../phone-numbers/utils/phone");
const BrazilianPhoneNumberRule_1 = require("./BrazilianPhoneNumberRule");
describe('BrazilianPhoneNumberRule', () => {
    it('skips groups and lids', () => {
        expect((0, phone_1.shouldSkipPhoneNormalization)('123@g.us')).toBe(true);
        expect((0, phone_1.shouldSkipPhoneNormalization)('123@lid')).toBe(true);
    });
    it('detects BR country code', () => {
        expect((0, BrazilianPhoneNumberRule_1.isBrazilCountryCode)('558591203123')).toBe(true);
        expect((0, BrazilianPhoneNumberRule_1.isBrazilCountryCode)('5491123456789')).toBe(false);
    });
    it('flags malformed BR numbers and accepts valid lengths', () => {
        expect((0, BrazilianPhoneNumberRule_1.isMalformedBrazilPhone)('55859912')).toBe(true);
        expect((0, BrazilianPhoneNumberRule_1.isMalformedBrazilPhone)('558591203123')).toBe(false);
        expect((0, BrazilianPhoneNumberRule_1.isMalformedBrazilPhone)('5585991203123')).toBe(false);
        expect((0, BrazilianPhoneNumberRule_1.isMalformedBrazilPhone)('123')).toBe(false);
    });
    it('detects BR landline numbers', () => {
        expect((0, BrazilianPhoneNumberRule_1.isBrazilLandline)('558540423147')).toBe(true);
        expect((0, BrazilianPhoneNumberRule_1.isBrazilMobile)('558540423147')).toBe(false);
    });
    it('detects BR mobile numbers', () => {
        expect((0, BrazilianPhoneNumberRule_1.isBrazilMobile)('558591203123')).toBe(true);
        expect((0, BrazilianPhoneNumberRule_1.isBrazilMobile)('5585991203123')).toBe(true);
    });
    it('accepts any digit after the leading 9 on a 9-digit local', () => {
        expect((0, BrazilianPhoneNumberRule_1.isBrazilMobile)('5511953523741')).toBe(true);
        expect((0, BrazilianPhoneNumberRule_1.isBrazilLandline)('5511953523741')).toBe(false);
        expect((0, BrazilianPhoneNumberRule_1.isBrazilMobile)('5511912345678')).toBe(true);
        expect((0, BrazilianPhoneNumberRule_1.isBrazilMobile)('5511902345678')).toBe(true);
    });
    it('keeps 9-digit mobiles out of the lookup range untouched', () => {
        expect((0, BrazilianPhoneNumberRule_1.needsBrazilWhatsAppLookup)('5511953523741')).toBe(false);
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilMobileForSendDigits)('5511953523741')).toBe('5511953523741');
    });
    it('detects landlines in both DDD ranges', () => {
        expect((0, BrazilianPhoneNumberRule_1.isBrazilLandline)('551151923057')).toBe(true);
        expect((0, BrazilianPhoneNumberRule_1.isBrazilLandline)('558540428310')).toBe(true);
        expect((0, BrazilianPhoneNumberRule_1.isBrazilMobile)('551151923057')).toBe(false);
        expect((0, BrazilianPhoneNumberRule_1.isBrazilMobile)('558540428310')).toBe(false);
    });
    it('rewrites toll-free (0800) numbers to the stored form', () => {
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilTollFreeDigits)('08000464636')).toBe('558000464636');
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilTollFreeDigits)('5508000464636')).toBe('558000464636');
    });
    it('leaves non-toll-free and already-stored numbers untouched', () => {
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilTollFreeDigits)('558000464636')).toBeNull();
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilTollFreeDigits)('5585991203123')).toBeNull();
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilTollFreeDigits)('551151923057')).toBeNull();
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilTollFreeDigits)('03001234567')).toBeNull();
    });
    it('requires lookup only for DDD 31-99 mobile numbers', () => {
        expect((0, BrazilianPhoneNumberRule_1.needsBrazilWhatsAppLookup)('5511987654321')).toBe(false);
        expect((0, BrazilianPhoneNumberRule_1.needsBrazilWhatsAppLookup)('558591203123')).toBe(true);
        expect((0, BrazilianPhoneNumberRule_1.needsBrazilWhatsAppLookup)('558540423147')).toBe(false);
    });
    it('keeps send heuristic without 9 for DDD 31-99 until lookup resolves', () => {
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilMobileForSendDigits)('558591203123')).toBe('558591203123');
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilMobileForSendDigits)('555399034520')).toBe('555399034520');
    });
    it('normalizes low DDD mobile numbers for send with 9 digits', () => {
        expect((0, BrazilianPhoneNumberRule_1.normalizeBrazilMobileForSendDigits)('551198765432')).toBe('5511998765432');
    });
    it('generates with and without 9 candidates', () => {
        expect((0, BrazilianPhoneNumberRule_1.generateBrazilMobileLookupCandidates)('558591203123')).toEqual([
            '558591203123',
            '5585991203123',
        ]);
        expect((0, BrazilianPhoneNumberRule_1.generateBrazilMobileLookupCandidates)('5585991203123')).toEqual([
            '558591203123',
            '5585991203123',
        ]);
    });
    it('extracts digits from chat ids', () => {
        expect((0, phone_1.extractPhoneDigits)('558591203123@c.us')).toBe('558591203123');
        expect((0, phone_1.extractPhoneDigits)('+558591203123')).toBe('558591203123');
    });
});
//# sourceMappingURL=BrazilianPhoneNumberRule.test.js.map