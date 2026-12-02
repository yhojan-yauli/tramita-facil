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
exports.McpAppService = void 0;
const common_1 = require("@nestjs/common");
const AppRepository_1 = require("../../app_sdk/storage/AppRepository");
const config_dto_1 = require("../dto/config.dto");
const ApiKeyService_1 = require("../../../core/services/ApiKeyService");
const nestjs_pino_1 = require("nestjs-pino");
let McpAppService = class McpAppService {
    constructor(logger) {
        this.logger = logger;
    }
    validate(app) {
        if (!app.config) {
            app.config = new config_dto_1.McpAppConfig();
        }
        delete app.config.key_id;
        delete app.config.key;
    }
    async beforeCreated(app) {
        void app;
    }
    async afterCreated(manager, app) {
        var _a, _b, _c;
        const keyDto = await new ApiKeyService_1.ApiKeyService(manager).createForApp({
            isAdmin: false,
            session: app.session,
            isActive: true,
            actions: (_b = (_a = app.config) === null || _a === void 0 ? void 0 : _a.actions) !== null && _b !== void 0 ? _b : null,
        }, app.id);
        const updatedConfig = Object.assign(Object.assign({}, ((_c = app.config) !== null && _c !== void 0 ? _c : {})), { key_id: keyDto.id });
        const repo = new AppRepository_1.AppRepository(manager.store.getWAHADatabase());
        await repo.update(app.id, { config: updatedConfig });
        app.config = updatedConfig;
    }
    async beforeEnabled(manager, savedApp, newApp) {
        var _a, _b;
        await this.requireKeyExists(manager, savedApp);
        await this.syncKeyActions(manager, savedApp, newApp);
        await this.setKeyActive(manager, savedApp, true);
        newApp.config = Object.assign(Object.assign({}, ((_a = newApp.config) !== null && _a !== void 0 ? _a : {})), { key_id: (_b = savedApp.config) === null || _b === void 0 ? void 0 : _b.key_id });
    }
    async beforeDisabled(manager, savedApp, newApp) {
        var _a, _b;
        await this.setKeyActive(manager, savedApp, false);
        newApp.config = Object.assign(Object.assign({}, ((_a = newApp.config) !== null && _a !== void 0 ? _a : {})), { key_id: (_b = savedApp.config) === null || _b === void 0 ? void 0 : _b.key_id });
    }
    async beforeUpdated(manager, savedApp, newApp) {
        var _a, _b;
        await this.requireKeyExists(manager, savedApp);
        await this.syncKeyActions(manager, savedApp, newApp);
        newApp.config = Object.assign(Object.assign({}, ((_a = newApp.config) !== null && _a !== void 0 ? _a : {})), { key_id: (_b = savedApp.config) === null || _b === void 0 ? void 0 : _b.key_id });
    }
    async beforeDeleted(manager, app) {
        await this.deleteKey(manager, app);
    }
    async beforeSessionDeleted(manager, app) {
        await this.deleteKey(manager, app);
    }
    async purge(manager, app) {
        void manager;
        void app;
    }
    async enrich(manager, app) {
        var _a, _b;
        const keyId = (_a = app.config) === null || _a === void 0 ? void 0 : _a.key_id;
        if (!keyId) {
            return;
        }
        const keyDto = await new ApiKeyService_1.ApiKeyService(manager).getById(keyId);
        if (!keyDto) {
            return;
        }
        app.config = Object.assign(Object.assign({}, ((_b = app.config) !== null && _b !== void 0 ? _b : {})), { key: keyDto.key });
    }
    plugins(app, session) {
        void app;
        void session;
        return [];
    }
    beforeSessionStart(app, session) {
        void app;
        void session;
    }
    afterSessionStart(app, session) {
        void app;
        void session;
    }
    async requireKeyExists(manager, app) {
        var _a;
        const keyId = (_a = app.config) === null || _a === void 0 ? void 0 : _a.key_id;
        if (!keyId) {
            throw new common_1.UnprocessableEntityException('MCP app has no associated API key. Delete this app and create a new one.');
        }
        const existing = await new ApiKeyService_1.ApiKeyService(manager).getById(keyId);
        if (!existing) {
            throw new common_1.UnprocessableEntityException(`The API key for this MCP app no longer exists. Delete this app and create a new one.`);
        }
    }
    async syncKeyActions(manager, savedApp, newApp) {
        var _a, _b, _c;
        const keyId = (_a = savedApp.config) === null || _a === void 0 ? void 0 : _a.key_id;
        if (!keyId) {
            return;
        }
        await new ApiKeyService_1.ApiKeyService(manager).updateForApp(keyId, {
            actions: (_c = (_b = newApp.config) === null || _b === void 0 ? void 0 : _b.actions) !== null && _c !== void 0 ? _c : null,
        });
    }
    async setKeyActive(manager, app, isActive) {
        var _a;
        const keyId = (_a = app.config) === null || _a === void 0 ? void 0 : _a.key_id;
        if (!keyId) {
            return;
        }
        await new ApiKeyService_1.ApiKeyService(manager).updateForApp(keyId, {
            isActive: isActive,
        });
    }
    async deleteKey(manager, app) {
        var _a;
        const keyId = (_a = app.config) === null || _a === void 0 ? void 0 : _a.key_id;
        if (!keyId) {
            return;
        }
        await new ApiKeyService_1.ApiKeyService(manager).deleteForApp(keyId);
    }
};
exports.McpAppService = McpAppService;
exports.McpAppService = McpAppService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, nestjs_pino_1.InjectPinoLogger)('McpAppService')),
    __metadata("design:paramtypes", [nestjs_pino_1.PinoLogger])
], McpAppService);
//# sourceMappingURL=McpAppService.js.map