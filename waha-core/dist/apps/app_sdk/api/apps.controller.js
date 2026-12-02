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
exports.AppsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const apps_1 = require("../apps/apps");
const UniqueAppResolver_1 = require("../services/UniqueAppResolver");
const IAppsService_1 = require("../services/IAppsService");
const manager_abc_1 = require("../../../core/abc/manager.abc");
const policies_decorator_1 = require("../../../core/auth/policies.decorator");
const policies_guard_1 = require("../../../core/auth/policies.guard");
const policies_1 = require("../../../core/auth/policies");
const casl_types_1 = require("../../../core/auth/casl.types");
const WAHAValidationPipe_1 = require("../../../nestjs/pipes/WAHAValidationPipe");
const registry_1 = require("../apps/registry");
const app_dto_1 = require("../dto/app.dto");
const query_dto_1 = require("../dto/query.dto");
let AppsController = class AppsController {
    constructor(appsService, manager, resolver) {
        this.appsService = appsService;
        this.manager = manager;
        this.resolver = resolver;
    }
    async list(query) {
        return this.appsService.list(this.manager, query.session);
    }
    async create(app) {
        var _a;
        const result = await this.appsService.create(this.manager, app);
        const isRunning = this.manager.isRunning(app.session);
        if (isRunning &&
            app.enabled &&
            ((_a = (0, registry_1.GetApp)(app.app)) === null || _a === void 0 ? void 0 : _a.definition.restartOnChange)) {
            await this.manager.restart(app.session);
        }
        return result;
    }
    async get(id, req) {
        var _a;
        const app = await this.appsService.get(this.manager, id);
        if (!app) {
            throw new common_1.NotFoundException(`App '${id}' not found`);
        }
        if (!((_a = req.ability) === null || _a === void 0 ? void 0 : _a.can(casl_types_1.Action.App, new casl_types_1.session(app.session)))) {
            throw new common_1.ForbiddenException();
        }
        return app;
    }
    async update(id, app, req) {
        var _a, _b, _c;
        const existing = await this.appsService.get(this.manager, id);
        if (existing) {
            if (!((_a = req.ability) === null || _a === void 0 ? void 0 : _a.can(casl_types_1.Action.App, new casl_types_1.session(existing.session)))) {
                throw new common_1.ForbiddenException();
            }
        }
        else {
            if (!((_b = req.ability) === null || _b === void 0 ? void 0 : _b.can(casl_types_1.Action.App, new casl_types_1.session(app.session)))) {
                throw new common_1.ForbiddenException();
            }
        }
        if (!app.id) {
            app.id = id;
        }
        else if (app.id !== id) {
            throw new common_1.NotFoundException(`App ID in path (${id}) does not match ID in body (${app.id})`);
        }
        const result = await this.appsService.upsert(this.manager, app);
        const isRunning = this.manager.isRunning(result.session);
        if (isRunning && ((_c = (0, registry_1.GetApp)(result.app)) === null || _c === void 0 ? void 0 : _c.definition.restartOnChange)) {
            await this.manager.restart(result.session);
        }
        return result;
    }
    async delete(id, req) {
        var _a, _b;
        const existing = await this.appsService.get(this.manager, id);
        if (!existing) {
            throw new common_1.NotFoundException(`App '${id}' not found`);
        }
        if (!((_a = req.ability) === null || _a === void 0 ? void 0 : _a.can(casl_types_1.Action.App, new casl_types_1.session(existing.session)))) {
            throw new common_1.ForbiddenException();
        }
        const app = await this.appsService.delete(this.manager, id);
        const isRunning = this.manager.isRunning(app.session);
        if (isRunning && ((_b = (0, registry_1.GetApp)(app.app)) === null || _b === void 0 ? void 0 : _b.definition.restartOnChange)) {
            await this.manager.restart(app.session);
        }
    }
    async purge(id, req) {
        var _a;
        const existing = await this.appsService.get(this.manager, id);
        if (!existing) {
            throw new common_1.NotFoundException(`App '${id}' not found`);
        }
        if (!((_a = req.ability) === null || _a === void 0 ? void 0 : _a.can(casl_types_1.Action.App, new casl_types_1.session(existing.session)))) {
            throw new common_1.ForbiddenException();
        }
        return await this.appsService.purge(this.manager, id);
    }
    async purgeUniqueApp(appName, session) {
        const app = await this.resolver.getEnabledApp(session, appName);
        return await this.appsService.purge(this.manager, app.id);
    }
};
exports.AppsController = AppsController;
__decorate([
    (0, common_1.Get)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'List all apps for a session' }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.App, (0, policies_1.FromQuery)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)(new WAHAValidationPipe_1.WAHAValidationPipe())),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_dto_1.ListAppsQuery]),
    __metadata("design:returntype", Promise)
], AppsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new app' }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.App, (0, policies_1.FromBody)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [app_dto_1.App]),
    __metadata("design:returntype", Promise)
], AppsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get app by ID' }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanServer)(casl_types_1.Action.Retrieve)),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AppsController.prototype, "get", null);
__decorate([
    (0, common_1.Put)('/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update an existing app' }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanServer)(casl_types_1.Action.Retrieve)),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, app_dto_1.App, Object]),
    __metadata("design:returntype", Promise)
], AppsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete an app' }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanServer)(casl_types_1.Action.Retrieve)),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AppsController.prototype, "delete", null);
__decorate([
    (0, common_1.Post)('/:id/purge'),
    (0, swagger_1.ApiOperation)({
        summary: 'Purge app storage by app ID',
        description: "Delete the app's stored data (database rows, caches) while keeping the app configured.",
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanServer)(casl_types_1.Action.Retrieve)),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AppsController.prototype, "purge", null);
__decorate([
    (0, common_1.Post)('/:app/:session/purge'),
    (0, swagger_1.ApiOperation)({
        summary: 'Purge app storage by app name and session',
        description: "Delete the unique app's stored data for the session. The app must be enabled.",
    }),
    (0, swagger_1.ApiParam)({ name: 'app', enum: apps_1.AppName }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.App, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Param)('app')),
    __param(1, (0, common_1.Param)('session')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AppsController.prototype, "purgeUniqueApp", null);
exports.AppsController = AppsController = __decorate([
    (0, swagger_1.ApiSecurity)('api_key'),
    (0, common_1.Controller)('api/apps'),
    (0, swagger_1.ApiTags)('🧩 Apps'),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    __param(0, (0, common_1.Inject)(IAppsService_1.AppsService)),
    __metadata("design:paramtypes", [Object, manager_abc_1.SessionManager,
        UniqueAppResolver_1.UniqueAppResolver])
], AppsController);
//# sourceMappingURL=apps.controller.js.map