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
exports.PhoneNumbersAppConfig = exports.PhoneNumbersRuleConfig = exports.PhoneNumbersBaseConfig = exports.PhoneNumbersCacheConfig = exports.DEFAULT_PERSISTENT_TTL = exports.DEFAULT_MEMORY_TTL = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const IsDuration_1 = require("../../../nestjs/validation/IsDuration");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
exports.DEFAULT_MEMORY_TTL = '24h';
exports.DEFAULT_PERSISTENT_TTL = '31d';
class PhoneNumbersCacheConfig {
    constructor() {
        this.memoryTtl = exports.DEFAULT_MEMORY_TTL;
        this.persistent = true;
        this.persistentTtl = exports.DEFAULT_PERSISTENT_TTL;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { memoryTtl: { required: false, type: () => String, default: exports.DEFAULT_MEMORY_TTL }, persistent: { required: false, type: () => Boolean, default: true }, persistentTtl: { required: false, type: () => String, default: exports.DEFAULT_PERSISTENT_TTL } };
    }
}
exports.PhoneNumbersCacheConfig = PhoneNumbersCacheConfig;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'TTL for resolved numbers in the in-memory cache tier, as a duration string.',
        required: false,
        default: exports.DEFAULT_MEMORY_TTL,
        example: '24h',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, IsDuration_1.IsDuration)(),
    __metadata("design:type", String)
], PhoneNumbersCacheConfig.prototype, "memoryTtl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Persist verified resolutions in the database so they survive session restarts. ' +
            'Unverified best-guesses and negatives are never persisted.',
        required: false,
        default: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PhoneNumbersCacheConfig.prototype, "persistent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'TTL for resolved numbers in the database cache tier, as a duration string.',
        required: false,
        default: exports.DEFAULT_PERSISTENT_TTL,
        example: '31d',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, IsDuration_1.IsDuration)(),
    __metadata("design:type", String)
], PhoneNumbersCacheConfig.prototype, "persistentTtl", void 0);
class PhoneNumbersBaseConfig {
    constructor() {
        this.strict = false;
        this.lookup = true;
        this.cache = new PhoneNumbersCacheConfig();
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { strict: { required: false, type: () => Boolean, default: false }, lookup: { required: false, type: () => Boolean, default: true }, cache: { required: false, type: () => require("./config.dto").PhoneNumbersCacheConfig, default: new PhoneNumbersCacheConfig() } };
    }
}
exports.PhoneNumbersBaseConfig = PhoneNumbersBaseConfig;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When a number is confirmed NOT to exist on WhatsApp: ' +
            'false (default) - warn and send the best-guess anyway; ' +
            'true - reject the send with 422. Strict trades delivery for certainty ' +
            'and can block valid sends on lookup false-negatives (throttling).',
        required: false,
        default: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PhoneNumbersBaseConfig.prototype, "strict", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Allow the WhatsApp server lookup tier for numbers the cache and the ' +
            'local contact store cannot resolve. When false, unresolved numbers are ' +
            'sent as provided.',
        required: false,
        default: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PhoneNumbersBaseConfig.prototype, "lookup", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cache tuning for resolved numbers.',
        required: false,
        type: PhoneNumbersCacheConfig,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => PhoneNumbersCacheConfig),
    __metadata("design:type", PhoneNumbersCacheConfig)
], PhoneNumbersBaseConfig.prototype, "cache", void 0);
class PhoneNumbersRuleConfig {
    static _OPENAPI_METADATA_FACTORY() {
        return { regexp: { required: true, type: () => String }, replace: { required: false, type: () => String } };
    }
}
exports.PhoneNumbersRuleConfig = PhoneNumbersRuleConfig;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Handle numbers (digits only, no + or @c.us) matching this regexp - resolve them to the chat id WhatsApp knows.',
        example: '^52',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PhoneNumbersRuleConfig.prototype, "regexp", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Also check the replaced form ("^52(\\d{10})$" => "521$1").',
        required: false,
        example: '521$1',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PhoneNumbersRuleConfig.prototype, "replace", void 0);
class PhoneNumbersAppConfig extends PhoneNumbersBaseConfig {
    static _OPENAPI_METADATA_FACTORY() {
        return { rules: { required: false, type: () => [require("./config.dto").PhoneNumbersRuleConfig] } };
    }
}
exports.PhoneNumbersAppConfig = PhoneNumbersAppConfig;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Which numbers to handle, first matching rule wins. No rules - handle every number.',
        required: false,
        type: [PhoneNumbersRuleConfig],
        example: [{ regexp: '^52(\\d{10})$', replace: '521$1' }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => PhoneNumbersRuleConfig),
    __metadata("design:type", Array)
], PhoneNumbersAppConfig.prototype, "rules", void 0);
//# sourceMappingURL=config.dto.js.map