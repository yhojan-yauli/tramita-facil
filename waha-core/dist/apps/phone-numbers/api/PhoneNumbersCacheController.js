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
exports.PhoneNumbersCacheController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const PhoneNumbersCorePlugin_1 = require("../plugins/PhoneNumbersCorePlugin");
const casl_types_1 = require("../../../core/auth/casl.types");
const policies_1 = require("../../../core/auth/policies");
const policies_decorator_1 = require("../../../core/auth/policies.decorator");
const SessionApiParam_1 = require("../../../nestjs/params/SessionApiParam");
const WAHAValidationPipe_1 = require("../../../nestjs/pipes/WAHAValidationPipe");
const pagination_dto_1 = require("../../../structures/pagination.dto");
const DEFAULT_LIMIT = 100;
class PhoneNumbersCacheController {
    constructor(manager, resolver, appService, appName) {
        this.manager = manager;
        this.resolver = resolver;
        this.appService = appService;
        this.appName = appName;
    }
    async memory(session, query) {
        var _a, _b;
        const app = await this.getApp(session);
        const plugin = this.resolver.getPlugin(app, PhoneNumbersCorePlugin_1.PhoneNumbersCorePlugin);
        if (!plugin) {
            throw new common_1.UnprocessableEntityException(`Session '${session}' is not running - the in-memory cache is not available.`);
        }
        const offset = (_a = query.offset) !== null && _a !== void 0 ? _a : 0;
        const limit = (_b = query.limit) !== null && _b !== void 0 ? _b : DEFAULT_LIMIT;
        return plugin.getMemoryCacheEntries().slice(offset, offset + limit);
    }
    async db(session, query) {
        var _a, _b;
        const app = await this.getApp(session);
        if (!this.appService.persistentEnabled(app)) {
            throw new common_1.UnprocessableEntityException(`Persistent cache is disabled for the app in session '${session}'.`);
        }
        const offset = (_a = query.offset) !== null && _a !== void 0 ? _a : 0;
        const limit = (_b = query.limit) !== null && _b !== void 0 ? _b : DEFAULT_LIMIT;
        return await this.repository(app).list(limit, offset);
    }
    async stats(session) {
        const app = await this.getApp(session);
        const plugin = this.resolver.getPlugin(app, PhoneNumbersCorePlugin_1.PhoneNumbersCorePlugin);
        const memory = plugin ? plugin.getMemoryCacheStats() : null;
        let db = null;
        if (this.appService.persistentEnabled(app)) {
            db = await this.repository(app).stats();
        }
        return { memory: memory, db: db };
    }
    async purge(session) {
        const app = await this.getApp(session);
        const deleted = await this.appService.purgeCache(this.manager, app);
        return { deleted: deleted };
    }
    async getApp(session) {
        return await this.resolver.getEnabledApp(session, this.appName);
    }
    repository(app) {
        const knex = this.manager.store.getWAHADatabase();
        return this.appService.repository(knex, app);
    }
}
exports.PhoneNumbersCacheController = PhoneNumbersCacheController;
__decorate([
    (0, common_1.Get)('cache/memory'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'List in-memory cache entries',
        description: 'Entries from the in-memory cache tier of the running session, ' +
            'sorted by key. The session must be running.',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    __param(0, (0, common_1.Param)('session')),
    __param(1, (0, common_1.Query)(new WAHAValidationPipe_1.WAHAValidationPipe())),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, pagination_dto_1.LimitOffsetParams]),
    __metadata("design:returntype", Promise)
], PhoneNumbersCacheController.prototype, "memory", null);
__decorate([
    (0, common_1.Get)('cache/db'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'List persistent cache entries',
        description: 'Entries from the persistent (database) cache tier, sorted by id. ' +
            'Works even when the session is stopped.',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    __param(0, (0, common_1.Param)('session')),
    __param(1, (0, common_1.Query)(new WAHAValidationPipe_1.WAHAValidationPipe())),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, pagination_dto_1.LimitOffsetParams]),
    __metadata("design:returntype", Promise)
], PhoneNumbersCacheController.prototype, "db", null);
__decorate([
    (0, common_1.Get)('cache/stats'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'Get cache stats',
        description: 'Stats for both cache tiers. "memory" is null when the session is not running, ' +
            '"db" is null when the persistent cache is disabled.',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    __param(0, (0, common_1.Param)('session')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PhoneNumbersCacheController.prototype, "stats", null);
__decorate([
    (0, common_1.Delete)('cache/purge'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'Purge the resolved-numbers cache',
        description: 'Removes ALL persistent cache entries and clears the in-memory tier ' +
            '(the in-memory tier only when the session is running).',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    __param(0, (0, common_1.Param)('session')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PhoneNumbersCacheController.prototype, "purge", null);
//# sourceMappingURL=PhoneNumbersCacheController.js.map