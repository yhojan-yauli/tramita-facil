"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneNumbersAppServiceBase = void 0;
const config_dto_1 = require("../dto/config.dto");
const PhoneNumbersCorePlugin_1 = require("../plugins/PhoneNumbersCorePlugin");
const PhoneNumbersGowsPlugin_1 = require("../plugins/PhoneNumbersGowsPlugin");
const PhoneNumbersNowebPlugin_1 = require("../plugins/PhoneNumbersNowebPlugin");
const PhoneNumbersCacheRepository_1 = require("../storage/PhoneNumbersCacheRepository");
const IsDuration_1 = require("../../../nestjs/validation/IsDuration");
const enums_dto_1 = require("../../../structures/enums.dto");
const ms = require("ms");
const PLUGINS = {
    [enums_dto_1.WAHAEngine.WEBJS]: PhoneNumbersCorePlugin_1.PhoneNumbersCorePlugin,
    [enums_dto_1.WAHAEngine.WPP]: PhoneNumbersCorePlugin_1.PhoneNumbersCorePlugin,
    [enums_dto_1.WAHAEngine.GOWS]: PhoneNumbersGowsPlugin_1.PhoneNumbersGowsPlugin,
    [enums_dto_1.WAHAEngine.NOWEB]: PhoneNumbersNowebPlugin_1.PhoneNumbersNowebPlugin,
};
class PhoneNumbersAppServiceBase {
    constructor(resolver) {
        this.resolver = resolver;
        this.Repository = PhoneNumbersCacheRepository_1.PhoneNumbersCacheRepository;
    }
    validate(app) {
        void app;
        return;
    }
    async beforeCreated(app) {
        void app;
        return;
    }
    async beforeEnabled(manager, savedApp, newApp) {
        void manager;
        void savedApp;
        void newApp;
    }
    async beforeDisabled(manager, savedApp, newApp) {
        void manager;
        void savedApp;
        void newApp;
    }
    async beforeUpdated(manager, savedApp, newApp) {
        void manager;
        void savedApp;
        void newApp;
    }
    async beforeDeleted(manager, app) {
        void manager;
        void app;
    }
    async afterCreated(manager, app) {
        void manager;
        void app;
    }
    async beforeSessionDeleted(manager, app) {
        void manager;
        void app;
    }
    async purge(manager, app) {
        await this.purgeCache(manager, app);
    }
    async purgeCache(manager, app) {
        var _a;
        const knex = manager.store.getWAHADatabase();
        const deleted = await this.repository(knex, app).purge();
        (_a = this.resolver.getPlugin(app, PhoneNumbersCorePlugin_1.PhoneNumbersCorePlugin)) === null || _a === void 0 ? void 0 : _a.clearMemoryCache();
        return deleted;
    }
    persistentEnabled(app) {
        var _a, _b;
        const config = app.config;
        return (_b = (_a = config === null || config === void 0 ? void 0 : config.cache) === null || _a === void 0 ? void 0 : _a.persistent) !== null && _b !== void 0 ? _b : true;
    }
    repository(knex, app) {
        var _a, _b;
        const config = app.config;
        const ttlMs = (_b = (0, IsDuration_1.parseDurationMs)((_a = config === null || config === void 0 ? void 0 : config.cache) === null || _a === void 0 ? void 0 : _a.persistentTtl)) !== null && _b !== void 0 ? _b : ms(config_dto_1.DEFAULT_PERSISTENT_TTL);
        return new this.Repository(knex, app.pk, ttlMs);
    }
    async enrich(manager, app) {
        void manager;
        void app;
    }
    plugins(app, session, store) {
        var _a;
        const config = (_a = app.config) !== null && _a !== void 0 ? _a : {};
        let repository = null;
        const appDb = app;
        if (this.persistentEnabled(appDb) && store && appDb.pk) {
            repository = this.repository(store.getWAHADatabase(), appDb);
        }
        const Plugin = PLUGINS[session.engine];
        return [
            Plugin.with(config, {
                repository: repository,
                rules: this.rules(config),
            }),
        ];
    }
    beforeSessionStart(app, session) {
        void app;
        void session;
        return;
    }
    afterSessionStart(app, session) {
        void app;
        void session;
        return;
    }
}
exports.PhoneNumbersAppServiceBase = PhoneNumbersAppServiceBase;
//# sourceMappingURL=PhoneNumbersAppServiceBase.js.map