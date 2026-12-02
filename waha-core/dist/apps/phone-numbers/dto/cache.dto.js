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
exports.PhoneNumbersCachePurgeResponse = exports.PhoneNumbersCacheStatsResponse = exports.PhoneNumbersDbCacheStats = exports.PhoneNumbersMemoryCacheStats = exports.PhoneNumbersDbCacheEntry = exports.PhoneNumbersMemoryCacheEntry = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
class PhoneNumbersMemoryCacheEntry {
    static _OPENAPI_METADATA_FACTORY() {
        return { key: { required: true, type: () => String }, chatId: { required: true, type: () => String }, expiresAt: { required: true, type: () => Date, nullable: true } };
    }
}
exports.PhoneNumbersMemoryCacheEntry = PhoneNumbersMemoryCacheEntry;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Phone number digits the cache entry is keyed by',
    }),
    __metadata("design:type", String)
], PhoneNumbersMemoryCacheEntry.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Resolved chat id. An empty string is a confirmed-negative - ' +
            'the number is verified NOT to exist on WhatsApp.',
    }),
    __metadata("design:type", String)
], PhoneNumbersMemoryCacheEntry.prototype, "chatId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the entry expires; null when it has no TTL',
        nullable: true,
        type: Date,
    }),
    __metadata("design:type", Date)
], PhoneNumbersMemoryCacheEntry.prototype, "expiresAt", void 0);
class PhoneNumbersDbCacheEntry {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, key: { required: true, type: () => String }, chatId: { required: true, type: () => String }, verified: { required: true, type: () => Boolean }, resolvedAt: { required: true, type: () => Date } };
    }
}
exports.PhoneNumbersDbCacheEntry = PhoneNumbersDbCacheEntry;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Record id',
    }),
    __metadata("design:type", Number)
], PhoneNumbersDbCacheEntry.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Phone number digits the cache entry is keyed by',
    }),
    __metadata("design:type", String)
], PhoneNumbersDbCacheEntry.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Resolved chat id',
    }),
    __metadata("design:type", String)
], PhoneNumbersDbCacheEntry.prototype, "chatId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the resolution was verified against WhatsApp',
    }),
    __metadata("design:type", Boolean)
], PhoneNumbersDbCacheEntry.prototype, "verified", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the number was resolved',
    }),
    __metadata("design:type", Date)
], PhoneNumbersDbCacheEntry.prototype, "resolvedAt", void 0);
class PhoneNumbersMemoryCacheStats {
    static _OPENAPI_METADATA_FACTORY() {
        return { total: { required: true, type: () => Number } };
    }
}
exports.PhoneNumbersMemoryCacheStats = PhoneNumbersMemoryCacheStats;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of entries in the in-memory cache',
    }),
    __metadata("design:type", Number)
], PhoneNumbersMemoryCacheStats.prototype, "total", void 0);
class PhoneNumbersDbCacheStats {
    static _OPENAPI_METADATA_FACTORY() {
        return { total: { required: true, type: () => Number }, verified: { required: true, type: () => Number } };
    }
}
exports.PhoneNumbersDbCacheStats = PhoneNumbersDbCacheStats;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total number of entries in the persistent cache',
    }),
    __metadata("design:type", Number)
], PhoneNumbersDbCacheStats.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of entries verified against WhatsApp',
    }),
    __metadata("design:type", Number)
], PhoneNumbersDbCacheStats.prototype, "verified", void 0);
class PhoneNumbersCacheStatsResponse {
    static _OPENAPI_METADATA_FACTORY() {
        return { memory: { required: true, type: () => require("./cache.dto").PhoneNumbersMemoryCacheStats, nullable: true }, db: { required: true, type: () => require("./cache.dto").PhoneNumbersDbCacheStats, nullable: true } };
    }
}
exports.PhoneNumbersCacheStatsResponse = PhoneNumbersCacheStatsResponse;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'In-memory cache stats; null when the session is not running',
        nullable: true,
        type: PhoneNumbersMemoryCacheStats,
    }),
    __metadata("design:type", PhoneNumbersMemoryCacheStats)
], PhoneNumbersCacheStatsResponse.prototype, "memory", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Persistent cache stats; null when the persistent cache is disabled',
        nullable: true,
        type: PhoneNumbersDbCacheStats,
    }),
    __metadata("design:type", PhoneNumbersDbCacheStats)
], PhoneNumbersCacheStatsResponse.prototype, "db", void 0);
class PhoneNumbersCachePurgeResponse {
    static _OPENAPI_METADATA_FACTORY() {
        return { deleted: { required: true, type: () => Number } };
    }
}
exports.PhoneNumbersCachePurgeResponse = PhoneNumbersCachePurgeResponse;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of entries removed from the persistent cache',
    }),
    __metadata("design:type", Number)
], PhoneNumbersCachePurgeResponse.prototype, "deleted", void 0);
//# sourceMappingURL=cache.dto.js.map