"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
const class_validator_1 = require("class-validator");
const IsDuration_1 = require("./IsDuration");
describe('parseDurationMs', () => {
    it('parses human duration strings into milliseconds', () => {
        expect((0, IsDuration_1.parseDurationMs)('1s')).toBe(1000);
        expect((0, IsDuration_1.parseDurationMs)('30m')).toBe(30 * 60 * 1000);
        expect((0, IsDuration_1.parseDurationMs)('24h')).toBe(24 * 60 * 60 * 1000);
        expect((0, IsDuration_1.parseDurationMs)('7d')).toBe(7 * 24 * 60 * 60 * 1000);
        expect((0, IsDuration_1.parseDurationMs)('7 days')).toBe(7 * 24 * 60 * 60 * 1000);
    });
    it('parses bare numbers as milliseconds', () => {
        expect((0, IsDuration_1.parseDurationMs)('500')).toBe(500);
    });
    it('rejects invalid values', () => {
        expect((0, IsDuration_1.parseDurationMs)('junk')).toBeNull();
        expect((0, IsDuration_1.parseDurationMs)('')).toBeNull();
        expect((0, IsDuration_1.parseDurationMs)('   ')).toBeNull();
        expect((0, IsDuration_1.parseDurationMs)(null)).toBeNull();
        expect((0, IsDuration_1.parseDurationMs)(undefined)).toBeNull();
        expect((0, IsDuration_1.parseDurationMs)(123)).toBeNull();
        expect((0, IsDuration_1.parseDurationMs)({})).toBeNull();
    });
    it('rejects negative durations', () => {
        expect((0, IsDuration_1.parseDurationMs)('-1h')).toBeNull();
        expect((0, IsDuration_1.parseDurationMs)('-5')).toBeNull();
    });
});
class TestDto {
}
__decorate([
    (0, IsDuration_1.IsDuration)(),
    __metadata("design:type", String)
], TestDto.prototype, "ttl", void 0);
async function validateTtl(ttl) {
    const dto = new TestDto();
    dto.ttl = ttl;
    return await (0, class_validator_1.validate)(dto);
}
describe('IsDuration', () => {
    it('accepts valid duration strings', async () => {
        expect(await validateTtl('30m')).toHaveLength(0);
        expect(await validateTtl('24h')).toHaveLength(0);
        expect(await validateTtl('7d')).toHaveLength(0);
    });
    it('rejects invalid values with a helpful message', async () => {
        const errors = await validateTtl('junk');
        expect(errors).toHaveLength(1);
        expect(errors[0].constraints).toEqual({
            isDuration: 'must be a duration string like "30m", "24h" or "7d".',
        });
    });
    it('rejects negative durations and non-strings', async () => {
        expect(await validateTtl('-1h')).toHaveLength(1);
        expect(await validateTtl(3600)).toHaveLength(1);
        expect(await validateTtl(undefined)).toHaveLength(1);
    });
});
//# sourceMappingURL=IsDuration.test.js.map