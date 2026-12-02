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
exports.ApiKeyRequest = exports.ScopedApiKeyRequest = exports.ApiKeyDTO = exports.SessionActionsDTO = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const SessionName_1 = require("../nestjs/validation/SessionName");
class SessionActionsDTO {
    static _OPENAPI_METADATA_FACTORY() {
        return { read: { required: false, type: () => Boolean }, send: { required: false, type: () => Boolean }, control: { required: false, type: () => Boolean }, setting: { required: false, type: () => Boolean }, app: { required: false, type: () => Boolean }, delete: { required: false, type: () => Boolean } };
    }
}
exports.SessionActionsDTO = SessionActionsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Read session data (messages, contacts, chats, groups, etc.)',
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], SessionActionsDTO.prototype, "read", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Send messages and manage session entities (groups, labels, channels, contacts, profile)',
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], SessionActionsDTO.prototype, "send", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Session lifecycle: start, stop, restart, logout, authenticate',
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], SessionActionsDTO.prototype, "control", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Session config: update session settings',
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], SessionActionsDTO.prototype, "setting", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Manage apps' }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], SessionActionsDTO.prototype, "app", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Delete the session' }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], SessionActionsDTO.prototype, "delete", void 0);
class ApiKeyDTO {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, key: { required: true, type: () => String }, isActive: { required: true, type: () => Boolean }, isAdmin: { required: true, type: () => Boolean }, session: { required: true, type: () => String, nullable: true }, actions: { required: true, type: () => Object, nullable: true } };
    }
}
exports.ApiKeyDTO = ApiKeyDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'key_id_00000000000000000000000000' }),
    __metadata("design:type", String)
], ApiKeyDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'key_11111111111AAAAAAAAAAAAAAAAAAAAA' }),
    __metadata("design:type", String)
], ApiKeyDTO.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], ApiKeyDTO.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], ApiKeyDTO.prototype, "isAdmin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'default', required: false, nullable: true }),
    __metadata("design:type", String)
], ApiKeyDTO.prototype, "session", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: SessionActionsDTO, required: false, nullable: true }),
    __metadata("design:type", Object)
], ApiKeyDTO.prototype, "actions", void 0);
class ScopedApiKeyRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { session: { required: true, type: () => String } };
    }
}
exports.ScopedApiKeyRequest = ScopedApiKeyRequest;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'default' }),
    (0, SessionName_1.SessionName)(),
    __metadata("design:type", String)
], ScopedApiKeyRequest.prototype, "session", void 0);
class ApiKeyRequest {
    constructor() {
        this.isAdmin = false;
        this.session = null;
        this.isActive = true;
        this.actions = null;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { isAdmin: { required: true, type: () => Boolean, default: false }, session: { required: true, type: () => String, nullable: true, default: null }, isActive: { required: true, type: () => Boolean, default: true }, actions: { required: true, type: () => require("./apikeys.dto").SessionActionsDTO, nullable: true, default: null } };
    }
}
exports.ApiKeyRequest = ApiKeyRequest;
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ApiKeyRequest.prototype, "isAdmin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'default', nullable: true }),
    (0, SessionName_1.SessionName)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ApiKeyRequest.prototype, "session", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: true, example: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ApiKeyRequest.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: SessionActionsDTO, required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => SessionActionsDTO),
    __metadata("design:type", SessionActionsDTO)
], ApiKeyRequest.prototype, "actions", void 0);
//# sourceMappingURL=apikeys.dto.js.map