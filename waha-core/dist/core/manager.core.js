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
exports.SessionManagerCore = void 0;
const common_1 = require("@nestjs/common");
const IAppsService_1 = require("../apps/app_sdk/services/IAppsService");
const GowsEngineConfigService_1 = require("./config/GowsEngineConfigService");
const NowebEngineConfigService_1 = require("./config/NowebEngineConfigService");
const WPPEngineConfigService_1 = require("./config/WPPEngineConfigService");
const WebJSEngineConfigService_1 = require("./config/WebJSEngineConfigService");
const session_gows_core_1 = require("./engines/gows/session.gows.core");
const session_noweb_core_1 = require("./engines/noweb/session.noweb.core");
const session_wpp_core_1 = require("./engines/wpp/session.wpp.core");
const session_webjs_core_1 = require("./engines/webjs/session.webjs.core");
const helpers_proxy_1 = require("./helpers.proxy");
const MediaManager_1 = require("./media/MediaManager");
const MediaStorageFactory_1 = require("./media/MediaStorageFactory");
const LocalSessionAuthRepository_1 = require("./storage/LocalSessionAuthRepository");
const LocalSessionConfigRepository_1 = require("./storage/LocalSessionConfigRepository");
const LocalStoreCore_1 = require("./storage/LocalStoreCore");
const MongoApiKeyRepository_1 = require("./storage/mongo/MongoApiKeyRepository");
const MongoSessionAuthRepository_1 = require("./storage/mongo/MongoSessionAuthRepository");
const MongoSessionConfigRepository_1 = require("./storage/mongo/MongoSessionConfigRepository");
const MongoSessionMeRepository_1 = require("./storage/mongo/MongoSessionMeRepository");
const MongoSessionWorkerRepository_1 = require("./storage/mongo/MongoSessionWorkerRepository");
const MongoStore_1 = require("./storage/mongo/MongoStore");
const PsqlConnectionConfig_1 = require("./storage/psql/PsqlConnectionConfig");
const PsqlApiKeyRepository_1 = require("./storage/psql/PsqlApiKeyRepository");
const PsqlSessionAuthRepository_1 = require("./storage/psql/PsqlSessionAuthRepository");
const PsqlSessionConfigRepository_1 = require("./storage/psql/PsqlSessionConfigRepository");
const PsqlSessionMeRepository_1 = require("./storage/psql/PsqlSessionMeRepository");
const PsqlSessionWorkerRepository_1 = require("./storage/psql/PsqlSessionWorkerRepository");
const PsqlStore_1 = require("./storage/psql/PsqlStore");
const Sqlite3ApiKeyRepository_1 = require("./storage/sqlite3/Sqlite3ApiKeyRepository");
const Sqlite3SessionMeRepository_1 = require("./storage/sqlite3/Sqlite3SessionMeRepository");
const Sqlite3SessionWorkerRepository_1 = require("./storage/sqlite3/Sqlite3SessionWorkerRepository");
const DefaultMap_1 = require("../utils/DefaultMap");
const logging_1 = require("../utils/logging");
const promiseTimeout_1 = require("../utils/promiseTimeout");
const complete_1 = require("../utils/reactive/complete");
const SwitchObservable_1 = require("../utils/reactive/SwitchObservable");
const config_1 = require("../config");
const version_1 = require("../version");
const lodash = require("lodash");
const mongodb_1 = require("mongodb");
const nestjs_pino_1 = require("nestjs-pino");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
const config_service_1 = require("../config.service");
const enums_dto_1 = require("../structures/enums.dto");
const manager_abc_1 = require("./abc/manager.abc");
const EngineConfigService_1 = require("./config/EngineConfigService");
const SessionPluginsService_1 = require("../plugins/SessionPluginsService");
const ALL = '*';
let SessionManagerCore = class SessionManagerCore extends manager_abc_1.SessionManager {
    constructor(config, engineConfigService, webjsEngineConfigService, wppEngineConfigService, nowebEngineConfigService, gowsConfigService, log, mediaStorageFactory, sessionPlugins, appsService) {
        super(log, config, gowsConfigService, appsService);
        this.engineConfigService = engineConfigService;
        this.webjsEngineConfigService = webjsEngineConfigService;
        this.wppEngineConfigService = wppEngineConfigService;
        this.nowebEngineConfigService = nowebEngineConfigService;
        this.mediaStorageFactory = mediaStorageFactory;
        this.sessionPlugins = sessionPlugins;
        this.SESSION_STOP_TIMEOUT = 3000;
        this.SESSION_UNPAIR_TIMEOUT = 1000;
        this.sessions = {};
        const engineName = this.engineConfigService.getDefaultEngineName();
        this.EngineClass = this.getEngine(engineName);
        this.engineBootstrap = this.getEngineBootstrap(engineName);
        this.events2 = new DefaultMap_1.DefaultMap((session) => new DefaultMap_1.DefaultMap((key) => new SwitchObservable_1.SwitchObservable((obs$) => {
            return obs$.pipe((0, rxjs_1.retry)(), (0, rxjs_1.share)());
        })));
    }
    async onModuleInit() {
        await this.init();
    }
    async onApplicationBootstrap() {
        await this.engineBootstrap.bootstrap();
        await this.restartSessions();
    }
    async init() {
        const mongoUrl = this.config.getSessionMongoUrl();
        const postgresUrl = this.config.getSessionPostgresUrl();
        if (mongoUrl) {
            this.log.info('Using mongo storage for session info.');
            const mongo = new mongodb_1.MongoClient(mongoUrl);
            this.log.info(`Connecting to mongo '${mongoUrl}'...`);
            await mongo.connect();
            this.log.info(`Connected to mongo '${mongoUrl}'!`);
            this.store = new MongoStore_1.MongoStore(mongo, (0, config_1.getNamespace)(), (0, config_1.getSessionNamespace)());
            await this.store.init();
            this.sessionAuthRepository = new MongoSessionAuthRepository_1.MongoSessionAuthRepository(this.store);
            this.sessionConfigRepository = new MongoSessionConfigRepository_1.MongoSessionConfigRepository(this.store);
            this.sessionMeRepository = new MongoSessionMeRepository_1.MongoSessionMeRepository(this.store);
            this.sessionWorkerRepository = new MongoSessionWorkerRepository_1.MongoSessionWorkerRepository(this.store);
            this.apiKeyRepository = new MongoApiKeyRepository_1.MongoApiKeyRepository(this.store);
        }
        else if (postgresUrl) {
            this.log.info('Using Postgres storage for session info.');
            const config = (0, PsqlConnectionConfig_1.parsePsql)(postgresUrl);
            const engine = (0, version_1.getEngineName)();
            config.application_name = `WAHA(${engine}) ${version_1.VERSION.version} - Manager`;
            this.store = new PsqlStore_1.PsqlStore(config, (0, config_1.getNamespace)(), (0, config_1.getSessionNamespace)());
            await this.store.init();
            this.sessionAuthRepository = new PsqlSessionAuthRepository_1.PsqlSessionAuthRepository(this.store);
            this.sessionConfigRepository = new PsqlSessionConfigRepository_1.PsqlSessionConfigRepository(this.store);
            this.sessionMeRepository = new PsqlSessionMeRepository_1.PsqlSessionMeRepository(this.store);
            this.sessionWorkerRepository = new PsqlSessionWorkerRepository_1.PsqlSessionWorkerRepository(this.store);
            this.apiKeyRepository = new PsqlApiKeyRepository_1.PsqlApiKeyRepository(this.store);
            const knex = this.store.getWAHADatabase();
            await this.appsService.migrate(knex);
        }
        else {
            this.log.info('Using local storage for session info.');
            this.store = new LocalStoreCore_1.LocalStoreCore((0, config_1.getNamespace)(), (0, config_1.getSessionNamespace)());
            await this.store.init();
            this.sessionAuthRepository = new LocalSessionAuthRepository_1.LocalSessionAuthRepository(this.store);
            this.sessionConfigRepository = new LocalSessionConfigRepository_1.LocalSessionConfigRepository(this.store);
            this.sessionMeRepository = new Sqlite3SessionMeRepository_1.Sqlite3SessionMeRepository(this.store);
            this.sessionWorkerRepository = new Sqlite3SessionWorkerRepository_1.Sqlite3SessionWorkerRepository(this.store);
            this.apiKeyRepository = new Sqlite3ApiKeyRepository_1.Sqlite3ApiKeyRepository(this.store);
            const knex = this.store.getWAHADatabase();
            await this.appsService.migrate(knex);
        }
        await this.sessionConfigRepository.init();
        await this.sessionMeRepository.init();
        await this.sessionWorkerRepository.init();
        await this.apiKeyRepository.init();
        this.listenEvents();
        await this.clearStorage();
    }
    async restartSessions() {
        let restartSessions;
        if (this.config.shouldRestartAllSessions) {
            this.log.info(`Restarting ALL STOPPED sessions...`);
            restartSessions = await this.sessionConfigRepository.getAllConfigs();
        }
        else if (this.config.shouldRestartWorkerSessions) {
            this.log.info(`Starting sessions for the worker "${this.workerId}"...`);
            restartSessions = await this.sessionWorkerRepository.getSessionsByWorker(this.workerId);
        }
        if (restartSessions != null) {
            this.restartStoppedSessions(restartSessions).catch((error) => {
                this.log.error(`Error while restarting STOPPED sessions: ${error}`);
                this.log.error(error.stack);
            });
        }
        else {
            this.log.info(`No sessions to restart.`);
        }
        this.startPredefinedSessions();
    }
    listenEvents() {
        this.events2
            .get(ALL)
            .get(enums_dto_1.WAHAEvents.SESSION_STATUS)
            .subscribe(async (data) => {
            if (data.me) {
                await this.sessionMeRepository.upsertMe(data.session, data.me);
            }
        });
    }
    async restartStoppedSessions(sessions) {
        await (0, promiseTimeout_1.sleep)(1000);
        const sleepS = this.config.autoStartDelaySeconds;
        this.log.info(`Restarting sessions with delay of ${sleepS} seconds...`);
        const sleepMs = this.config.autoStartDelaySeconds * 1000;
        for (const sessionName of sessions) {
            const log = this.log.logger.child({ session: sessionName });
            await this.withLock(sessionName, async () => {
                log.info(`Restarting STOPPED session...`);
                await this.start(sessionName).catch((error) => {
                    log.error(`Failed to start STOPPED session: ${error}`);
                    log.error(error.stack);
                });
            })
                .catch((error) => {
                log.error(`Failed to restart STOPPED session: ${error}`);
                log.error(error.stack);
            });
            await (0, promiseTimeout_1.sleep)(sleepMs);
        }
        this.log.info(`STOPPED sessions have been restarted.`);
    }
    getEngine(engine) {
        if (engine === enums_dto_1.WAHAEngine.WEBJS) {
            this.SESSION_STOP_TIMEOUT = 3000;
            return session_webjs_core_1.WhatsappSessionWebJSCore;
        }
        else if (engine === enums_dto_1.WAHAEngine.WPP) {
            this.SESSION_STOP_TIMEOUT = 3000;
            return session_wpp_core_1.WhatsappSessionWPPCore;
        }
        else if (engine === enums_dto_1.WAHAEngine.NOWEB) {
            this.SESSION_STOP_TIMEOUT = 1000;
            return session_noweb_core_1.WhatsappSessionNoWebCore;
        }
        else if (engine === enums_dto_1.WAHAEngine.GOWS) {
            this.SESSION_STOP_TIMEOUT = 10;
            return session_gows_core_1.WhatsappSessionGoWSCore;
        }
        else {
            throw new Error(`Unknown whatsapp engine '${engine}'.`);
        }
    }
    async beforeApplicationShutdown(signal) {
        var _a;
        this.log.info('Stopping all sessions...');
        const promises = Object.keys(this.sessions).map(async (sessionName) => {
            await this.withLock(sessionName, async () => {
                await this.stop(sessionName, true);
            });
        });
        await Promise.all(promises);
        this.log.info('All sessions have been stopped.');
        this.stopEvents();
        await ((_a = this.store) === null || _a === void 0 ? void 0 : _a.close());
        await this.engineBootstrap.shutdown();
    }
    async clearStorage() {
        const storage = await this.mediaStorageFactory.build('all', this.log.logger.child({ name: 'Storage' }));
        await storage.purge();
    }
    async exists(name) {
        return await this.sessionConfigRepository.exists(name);
    }
    isRunning(name) {
        return !!this.sessions[name];
    }
    async upsert(name, config) {
        this.log.info({ session: name }, `Saving session...`);
        await this.sessionAuthRepository.init(name);
        await this.sessionConfigRepository.saveConfig(name, config || {});
        this.log.info({ session: name }, `Session saved.`);
    }
    async delete(name) {
        this.log.info({ session: name }, `Deleting session...`);
        await this.appsService.removeBySession(this, name);
        await this.sessionConfigRepository.deleteConfig(name);
        await this.sessionAuthRepository.clean(name);
        await this.sessionMeRepository.removeMe(name);
        await this.sessionWorkerRepository.remove(name);
        this.log.info({ session: name }, `Session deleted.`);
    }
    async start(name) {
        this.log.info({ session: name }, `Starting session...`);
        if (this.isRunning(name)) {
            this.log.info({ session: name }, `Session is already running.`);
            return;
        }
        const logger = this.log.logger.child({ session: name });
        const config = await this.sessionConfigRepository.getConfig(name);
        await this.sessionAuthRepository.init(name);
        logger.level = (0, logging_1.getPinoLogLevel)(config === null || config === void 0 ? void 0 : config.debug);
        const loggerBuilder = logger;
        const storage = await this.mediaStorageFactory.build(name, loggerBuilder.child({ name: 'Storage' }));
        await storage.init();
        const mediaManager = new MediaManager_1.MediaManager(name, storage, loggerBuilder.child({ name: 'MediaManager' }));
        const proxyConfig = this.getProxyConfig(name, config);
        const sessionConfig = {
            name,
            mediaManager,
            loggerBuilder,
            printQR: this.engineConfigService.shouldPrintQR,
            sessionStore: this.store,
            proxyConfig: proxyConfig,
            sessionConfig: config,
            ignore: this.ignoreChatsConfig(config),
            media: this.config.mediaConfig,
        };
        if (this.EngineClass === session_webjs_core_1.WhatsappSessionWebJSCore) {
            sessionConfig.engineConfig = this.webjsEngineConfigService.getConfig();
        }
        else if (this.EngineClass === session_wpp_core_1.WhatsappSessionWPPCore) {
            sessionConfig.engineConfig = this.wppEngineConfigService.getConfig();
        }
        else if (this.EngineClass === session_gows_core_1.WhatsappSessionGoWSCore) {
            sessionConfig.engineConfig = this.gowsConfigService.getConfig();
        }
        else if (this.EngineClass === session_noweb_core_1.WhatsappSessionNoWebCore) {
            sessionConfig.engineConfig =
                await this.nowebEngineConfigService.getConfig();
        }
        const session = new this.EngineClass(sessionConfig);
        this.sessions[name] = session;
        this.updateSessions();
        for (const options of this.sessionPlugins.plugins(session)) {
            session.plugins.add(options);
        }
        try {
            await this.appsService.beforeSessionStart(session, this.store);
        }
        catch (e) {
            logger.error(`Apps Error: ${e}`);
            session.status = enums_dto_1.WAHASessionStatus.FAILED;
        }
        session.plugins.attach();
        if (session.status !== enums_dto_1.WAHASessionStatus.FAILED) {
            await session.start();
            logger.info('Session has been started.');
            await this.appsService.afterSessionStart(session, this.store);
        }
        return {
            name: session.name,
            status: session.status,
            config: session.sessionConfig,
        };
    }
    updateSessions() {
        const sessions = Object.values(this.sessions);
        for (const eventName in enums_dto_1.WAHAEvents) {
            const event = enums_dto_1.WAHAEvents[eventName];
            const streams = [];
            for (const session of sessions) {
                const stream$ = session
                    .getEventObservable(event)
                    .pipe((0, operators_1.map)((0, manager_abc_1.populateSessionInfo)(event, session)), (0, rxjs_1.share)());
                this.events2.get(session.name).get(event).switch(stream$);
                streams.push(stream$);
            }
            this.events2
                .get(ALL)
                .get(event)
                .switch((0, rxjs_1.merge)(...streams));
        }
    }
    getSessionEvent(session, event) {
        return this.events2.get(session).get(event);
    }
    async stop(name, silent) {
        if (!this.isRunning(name)) {
            this.log.debug({ session: name }, `Session is not running.`);
            return;
        }
        this.log.info({ session: name }, `Stopping session...`);
        try {
            const session = this.getSession(name);
            await session.stop();
        }
        catch (err) {
            this.log.warn({ session: name }, `Error while stopping session`);
            if (!silent) {
                throw err;
            }
        }
        this.log.info({ session: name }, `Session has been stopped.`);
        delete this.sessions[name];
        this.updateSessions();
        await (0, promiseTimeout_1.sleep)(this.SESSION_STOP_TIMEOUT);
    }
    async unpair(name) {
        const session = this.sessions[name];
        if (!session) {
            return;
        }
        this.log.info({ session: name }, 'Unpairing the device from account...');
        await session.unpair().catch((err) => {
            this.log.warn(`Error while unpairing from device: ${err}`);
        });
        await (0, promiseTimeout_1.sleep)(this.SESSION_UNPAIR_TIMEOUT);
    }
    async logout(name) {
        this.log.info({ session: name }, `Logging out session...`);
        await this.sessionAuthRepository.clean(name);
        await this.sessionMeRepository.removeMe(name);
        this.log.info({ session: name }, `Session has been logged out.`);
    }
    getProxyConfig(name, config) {
        if (config === null || config === void 0 ? void 0 : config.proxy) {
            return config.proxy;
        }
        return (0, helpers_proxy_1.getProxyConfig)(this.config, this.sessions, name);
    }
    getSession(name) {
        const session = this.sessions[name];
        if (!session) {
            throw new common_1.NotFoundException(`We didn't find a session with name '${name}'.\n` +
                `Please start it first by using POST /api/sessions/${name}/start request`);
        }
        return session;
    }
    async getRuntimeSessions(name = null) {
        let names = Object.keys(this.sessions);
        if (name) {
            names = names.filter((n) => n === name);
        }
        const sessions = names.map((sessionName) => this.sessions[sessionName].getSessionInfo());
        return await Promise.all(sessions);
    }
    async getOfflineSessions(name = null) {
        let names = await this.sessionConfigRepository.getAllConfigs();
        if (name) {
            names = names.filter((n) => n === name);
        }
        const configBySession = await this.sessionConfigRepository.getConfigBySessions(names);
        const meBySession = await this.sessionMeRepository.getMeBySessions(names);
        const sessions = names.map((sessionName) => {
            var _a, _b;
            const status = enums_dto_1.WAHASessionStatus.STOPPED;
            return {
                name: sessionName,
                status: status,
                config: (_a = configBySession.get(sessionName)) !== null && _a !== void 0 ? _a : null,
                me: (_b = meBySession.get(sessionName)) !== null && _b !== void 0 ? _b : null,
                presence: null,
                timestamps: {
                    activity: null,
                },
            };
        });
        return sessions;
    }
    async getSessions(all) {
        const runtimeSessions = await this.getRuntimeSessions();
        let offlineSessions = [];
        if (all) {
            offlineSessions = await this.getOfflineSessions();
        }
        const sessions = lodash.keyBy([...offlineSessions, ...runtimeSessions], 'name');
        const workersInfo = await this.sessionWorkerRepository.getAll();
        const workerBySession = lodash.keyBy(workersInfo, 'id');
        Object.keys(sessions).forEach((sessionName) => {
            var _a;
            sessions[sessionName].assignedWorker =
                (_a = workerBySession[sessionName]) === null || _a === void 0 ? void 0 : _a.worker;
        });
        return Object.values(sessions);
    }
    async getSessionInfo(name) {
        let session = null;
        const runtimeSessions = await this.getRuntimeSessions(name);
        if (runtimeSessions.length === 1) {
            session = runtimeSessions[0];
        }
        if (!session) {
            const offlineSessions = await this.getOfflineSessions(name);
            if (offlineSessions.length === 1) {
                session = offlineSessions[0];
            }
        }
        if (!session) {
            return null;
        }
        const engine = await this.fetchEngineInfo(name);
        return Object.assign(Object.assign({}, session), { engine: engine });
    }
    async fetchEngineInfo(sessionName) {
        var _a;
        if (!this.sessions[sessionName]) {
            return {};
        }
        const session = this.sessions[sessionName];
        let engineInfo = {};
        try {
            engineInfo = await (0, promiseTimeout_1.promiseTimeout)(3000, session.getEngineInfo());
        }
        catch (error) {
            this.log.debug({ session: session.name, error: `${error}` }, 'Can not get engine info');
        }
        return Object.assign({ engine: (_a = this.sessions[sessionName]) === null || _a === void 0 ? void 0 : _a.engine }, engineInfo);
    }
    stopEvents() {
        for (const events of this.events2.values()) {
            (0, complete_1.complete)(events);
        }
    }
};
exports.SessionManagerCore = SessionManagerCore;
exports.SessionManagerCore = SessionManagerCore = __decorate([
    (0, common_1.Injectable)(),
    __param(9, (0, common_1.Inject)(IAppsService_1.AppsService)),
    __metadata("design:paramtypes", [config_service_1.WhatsappConfigService,
        EngineConfigService_1.EngineConfigService,
        WebJSEngineConfigService_1.WebJSEngineConfigService,
        WPPEngineConfigService_1.WPPEngineConfigService,
        NowebEngineConfigService_1.NowebEngineConfigService,
        GowsEngineConfigService_1.GowsEngineConfigService,
        nestjs_pino_1.PinoLogger,
        MediaStorageFactory_1.MediaStorageFactory,
        SessionPluginsService_1.SessionPluginsService, Object])
], SessionManagerCore);
//# sourceMappingURL=manager.core.js.map