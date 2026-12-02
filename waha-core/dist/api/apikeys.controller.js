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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiKeysController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const manager_abc_1 = require("../core/abc/manager.abc");
const casl_types_1 = require("../core/auth/casl.types");
const policies_1 = require("../core/auth/policies");
const policies_decorator_1 = require("../core/auth/policies.decorator");
const policies_guard_1 = require("../core/auth/policies.guard");
const ApiKeyService_1 = require("../core/services/ApiKeyService");
const WAHAValidationPipe_1 = require("../nestjs/pipes/WAHAValidationPipe");
const apikeys_dto_1 = require("../structures/apikeys.dto");
let ApiKeysController = class ApiKeysController {
    constructor(manager) {
        this.manager = manager;
    }
    get service() {
        return new ApiKeyService_1.ApiKeyService(this.manager);
    }
    async create(body) {
        return this.service.create(body);
    }
    async list() {
        return this.service.list();
    }
    async media(body) {
        return this.service.createOrGetMediaKey(body.session);
    }
    async control(body) {
        return this.service.createOrGetControlKey(body.session);
    }
    async update(id, body) {
        return this.service.update(id, body);
    }
    async delete(id) {
        return this.service.delete(id);
    }
};
exports.ApiKeysController = ApiKeysController;
__decorate([
    (0, common_1.Post)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new API key' }),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201, type: require("../structures/apikeys.dto").ApiKeyDTO }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [apikeys_dto_1.ApiKeyRequest]),
    __metadata("design:returntype", Promise)
], ApiKeysController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all API keys' }),
    openapi.ApiResponse({ status: 200, type: [require("../structures/apikeys.dto").ApiKeyDTO] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ApiKeysController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('/media'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create or get a media-download-only API key for a session',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Read, (0, policies_1.FromBody)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201, type: require("../structures/apikeys.dto").ApiKeyDTO }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [apikeys_dto_1.ScopedApiKeyRequest]),
    __metadata("design:returntype", Promise)
], ApiKeysController.prototype, "media", null);
__decorate([
    (0, common_1.Post)('/control'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create or get a control-only API key for a session',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromBody)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201, type: require("../structures/apikeys.dto").ApiKeyDTO }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [apikeys_dto_1.ScopedApiKeyRequest]),
    __metadata("design:returntype", Promise)
], ApiKeysController.prototype, "control", null);
__decorate([
    (0, common_1.Put)('/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update an API key' }),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 200, type: require("../structures/apikeys.dto").ApiKeyDTO }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, apikeys_dto_1.ApiKeyRequest]),
    __metadata("design:returntype", Promise)
], ApiKeysController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete an API key' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ApiKeysController.prototype, "delete", null);
exports.ApiKeysController = ApiKeysController = __decorate([
    (0, swagger_1.ApiSecurity)('api_key'),
    (0, common_1.Controller)('api/keys'),
    (0, swagger_1.ApiTags)('🔑 Api Keys'),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanServer)(casl_types_1.Action.Manage)),
    __metadata("design:paramtypes", [manager_abc_1.SessionManager])
], ApiKeysController);
//# sourceMappingURL=apikeys.controller.js.map