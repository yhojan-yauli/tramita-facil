"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ContactService_1 = require("./ContactService");
describe('sanitizeName', () => {
    it('should return the same name', () => {
        const name = 'John Doe';
        expect((0, ContactService_1.sanitizeName)(name)).toBe(name);
    });
    it('should return 254 symbols max', () => {
        const name = 'a'.repeat(300);
        expect((0, ContactService_1.sanitizeName)(name)).toBe('a'.repeat(255));
    });
    it('should remove bidi characters and trim the name', () => {
        const name = '‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪‏‪+123123‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏‬‏';
        expect((0, ContactService_1.sanitizeName)(name)).toBe('+123123');
    });
    it('should not remove bidi characters if within limit', () => {
        const name = 'محمد +123';
        expect((0, ContactService_1.sanitizeName)(name)).toBe(name);
    });
});
describe('IsRawName', () => {
    const placeholders = [
        '11111111111@c.us',
        '11111111111@c.us',
        '011111111111111@lid',
        '+11111111111',
        '+11111111111',
        'Johnny',
    ];
    const cases = [
        { name: '', expected: true },
        { name: '   ', expected: true },
        { name: '11111111111@c.us', expected: true },
        { name: '11111111111', expected: true },
        { name: '+11111111111', expected: true },
        { name: '011111111111111@lid', expected: true },
        { name: '011111111111111', expected: true },
        { name: 'Johnny', expected: true },
        { name: ' johnny ', expected: true },
        { name: 'John Doe', expected: false },
        { name: 'John (Sales)', expected: false },
    ];
    it.each(cases)('$name', ({ name, expected }) => {
        expect((0, ContactService_1.IsRawName)(name, placeholders)).toBe(expected);
    });
    it('treats a nameless contact with no ids as placeholder', () => {
        expect((0, ContactService_1.IsRawName)('', [null, undefined])).toBe(true);
        expect((0, ContactService_1.IsRawName)('John', [null, undefined])).toBe(false);
    });
});
//# sourceMappingURL=ContactService.test.js.map