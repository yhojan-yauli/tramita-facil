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
exports.AppsEnabledService = exports.AppUniquePerSessionError = exports.AppDisableError = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const migrations_1 = require("../migrations");
const ids_1 = require("../../../utils/ids");
const nestjs_pino_1 = require("nestjs-pino");
const AppRepository_1 = require("../storage/AppRepository");
const AppRuntime_1 = require("../apps/AppRuntime");
const definition_1 = require("../apps/definition");
const registry_1 = require("../apps/registry");
class AppDisableError extends common_1.UnprocessableEntityException {
    constructor(app) {
        super(`App '${app}' is disabled in runtime configuration - adjust WAHA_APPS_ON / WAHA_APPS_OFF environment variables to enable it.`);
    }
}
exports.AppDisableError = AppDisableError;
class AppUniquePerSessionError extends common_1.UnprocessableEntityException {
    constructor(app, session, existingAppId) {
        super(`Only one '${app}' app is allowed per session. ` +
            `Session '${session}' already has a '${app}' app with ID '${existingAppId}'.`);
    }
}
exports.AppUniquePerSessionError = AppUniquePerSessionError;
let AppsEnabledService = class AppsEnabledService {
    constructor(logger, moduleRef) {
        this.logger = logger;
        this.moduleRef = moduleRef;
    }
    async list(manager, session) {
        const knex = manager.store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const apps = await repo.getAllBySession(session);
        for (const app of apps) {
            delete app.pk;
            const service = this.getAppService(app);
            await (service === null || service === void 0 ? void 0 : service.enrich(manager, app));
        }
        return apps;
    }
    async create(manager, app) {
        await this.checkSessionExists(manager, app.session);
        app.id = app.id || (0, ids_1.generatePrefixedId)('app');
        const knex = manager.store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const existingApp = await repo.getById(app.id);
        if (existingApp) {
            throw new Error(`App with ID '${app.id}' already exists.`);
        }
        if ((0, definition_1.isUniqueApp)(app.app)) {
            const existingApps = await repo.getAllBySession(app.session);
            const duplicateApp = existingApps.find((existingApp) => existingApp.app === app.app);
            if (duplicateApp) {
                throw new AppUniquePerSessionError(app.app, app.session, duplicateApp.id);
            }
        }
        const service = this.getAppService(app);
        if (app.enabled && !service && !AppRuntime_1.AppRuntimeConfig.HasApp(app.app)) {
            throw new AppDisableError(app.app);
        }
        service === null || service === void 0 ? void 0 : service.validate(app);
        if (app.enabled !== false) {
            await service.beforeCreated(app);
        }
        const result = await repo.save(app);
        delete result.pk;
        if (app.enabled !== false) {
            await (service === null || service === void 0 ? void 0 : service.afterCreated(manager, result));
        }
        return result;
    }
    async get(manager, appId) {
        const knex = manager.store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const app = await repo.getById(appId);
        if (!app) {
            return null;
        }
        delete app.pk;
        const service = this.getAppService(app);
        await (service === null || service === void 0 ? void 0 : service.enrich(manager, app));
        return app;
    }
    async upsert(manager, app) {
        return await this.update(manager, app, true);
    }
    async update(manager, app, upsert = false) {
        await this.checkSessionExists(manager, app.session);
        const knex = manager.store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const savedApp = await repo.getById(app.id);
        if (!savedApp && upsert) {
            return this.create(manager, app);
        }
        if (!savedApp) {
            throw new common_1.NotFoundException(`App '${app.id}' not found`);
        }
        if (savedApp.app != app.app) {
            throw new Error(`Can not change app type. Delete and create a new app. Before type: '${savedApp.app}' After type: '${app.app}'`);
        }
        if (savedApp.session != app.session) {
            throw new Error(`Can not change session. Delete and create a new app. Before session: '${savedApp.session}' After session: '${app.session}'`);
        }
        const service = this.getAppService(app);
        if (app.enabled && !service && !AppRuntime_1.AppRuntimeConfig.HasApp(app.app)) {
            throw new AppDisableError(app.app);
        }
        service === null || service === void 0 ? void 0 : service.validate(app);
        const hasEnabledChange = savedApp.enabled !== app.enabled;
        if (hasEnabledChange) {
            if (app.enabled) {
                await (service === null || service === void 0 ? void 0 : service.beforeEnabled(manager, savedApp, app));
            }
            else {
                await (service === null || service === void 0 ? void 0 : service.beforeDisabled(manager, savedApp, app));
            }
        }
        else {
            await (service === null || service === void 0 ? void 0 : service.beforeUpdated(manager, savedApp, app));
        }
        await repo.update(app.id, app);
        const updated = await repo.getById(app.id);
        updated === null || updated === void 0 ? true : delete updated.pk;
        return updated;
    }
    async delete(manager, appId) {
        const knex = manager.store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const app = await repo.getById(appId);
        if (!app) {
            throw new common_1.NotFoundException(`App '${appId}' not found`);
        }
        const service = this.getAppService(app);
        await (service === null || service === void 0 ? void 0 : service.beforeDeleted(manager, app));
        await repo.delete(app.id);
        delete app.pk;
        return app;
    }
    async purge(manager, appId) {
        const knex = manager.store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const app = await repo.getById(appId);
        if (!app) {
            throw new common_1.NotFoundException(`App '${appId}' not found`);
        }
        const service = this.getAppService(app);
        if (!service) {
            throw new AppDisableError(app.app);
        }
        await service.purge(manager, app);
        delete app.pk;
        return app;
    }
    async purgeBySession(manager, session) {
        const knex = manager.store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const apps = await repo.getAllBySession(session);
        for (const app of apps) {
            const service = this.getAppService(app);
            if (!service) {
                continue;
            }
            await service.purge(manager, app);
        }
    }
    async removeBySession(manager, session) {
        const knex = manager.store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const apps = await repo.getAllBySession(session);
        for (const app of apps) {
            const service = this.getAppService(app);
            await (service === null || service === void 0 ? void 0 : service.beforeSessionDeleted(manager, app));
        }
        await repo.deleteBySession(session);
    }
    async beforeSessionStart(session, store) {
        const knex = store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const apps = await repo.getEnabledBySession(session.name);
        for (const app of apps) {
            const service = this.getAppService(app);
            if (!service && !AppRuntime_1.AppRuntimeConfig.HasApp(app.app)) {
                throw new AppDisableError(app.app);
            }
            const plugins = service.plugins(app, session, store);
            for (const options of plugins) {
                session.plugins.add(options, app.id);
            }
            service.beforeSessionStart(app, session);
        }
    }
    async afterSessionStart(session, store) {
        const knex = store.getWAHADatabase();
        const repo = new AppRepository_1.AppRepository(knex);
        const apps = await repo.getEnabledBySession(session.name);
        for (const app of apps) {
            const service = this.getAppService(app);
            if (!service && !AppRuntime_1.AppRuntimeConfig.HasApp(app.app)) {
                throw new AppDisableError(app.app);
            }
            service.afterSessionStart(app, session);
        }
    }
    async syncSessionApps(manager, session, apps) {
        const duplicateUniqueApp = (0, definition_1.findDuplicateUniqueApp)(apps);
        if (duplicateUniqueApp !== null) {
            throw new common_1.UnprocessableEntityException(`Only one '${duplicateUniqueApp}' app is allowed per session - remove duplicate entries from 'apps'.`);
        }
        const existing = await this.list(manager, session);
        const ids = new Set();
        for (const app of apps) {
            if (!app.id) {
                const found = existing.find((a) => a.app === app.app);
                if (found) {
                    app.id = found.id;
                }
            }
            app.session = session;
            await this.upsert(manager, app);
            ids.add(app.id);
        }
        for (const app of existing) {
            if (ids.has(app.id)) {
                continue;
            }
            await this.delete(manager, app.id);
        }
    }
    async migrate(knex) {
        await (0, migrations_1.migrate)(knex);
    }
    getAppService(app) {
        const appModule = (0, registry_1.GetApp)(app.app);
        if (!appModule) {
            throw new Error(`App '${app.app}' not supported`);
        }
        try {
            return this.moduleRef.get(appModule.Service, { strict: false });
        }
        catch (_a) {
            return null;
        }
    }
    async checkSessionExists(manager, sessionName) {
        const session = await manager.exists(sessionName);
        if (session === null) {
            throw new common_1.NotFoundException('Session not found');
        }
    }
};
exports.AppsEnabledService = AppsEnabledService;
exports.AppsEnabledService = AppsEnabledService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, nestjs_pino_1.InjectPinoLogger)('AppsService')),
    __metadata("design:paramtypes", [nestjs_pino_1.PinoLogger,
        core_1.ModuleRef])
], AppsEnabledService);
//# sourceMappingURL=AppsEnabledService.js.map