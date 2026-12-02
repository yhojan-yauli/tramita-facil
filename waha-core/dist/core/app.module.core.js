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
exports.AppModuleCore = exports.PROVIDERS = exports.PROVIDERS_BASE = exports.CONTROLLERS = exports.IMPORTS = exports.IMPORTS_CORE = void 0;
const process = require("node:process");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const passport_1 = require("@nestjs/passport");
const terminus_1 = require("@nestjs/terminus");
const channels_controller_1 = require("../api/channels.controller");
const lids_controller_1 = require("../api/lids.controller");
const apikeys_controller_1 = require("../api/apikeys.controller");
const profile_controller_1 = require("../api/profile.controller");
const server_controller_1 = require("../api/server.controller");
const server_debug_controller_1 = require("../api/server.debug.controller");
const websocket_gateway_core_1 = require("../api/websocket.gateway.core");
const apps_module_1 = require("../apps/apps.module");
const contacts_session_controller_1 = require("../api/contacts.session.controller");
const apiKey_strategy_1 = require("./auth/apiKey.strategy");
const auth_1 = require("./auth/auth");
const api_key_auth_middleware_1 = require("./auth/api-key-auth.middleware");
const WebSocketAuth_1 = require("./auth/WebSocketAuth");
const GowsEngineConfigService_1 = require("./config/GowsEngineConfigService");
const NowebEngineConfigService_1 = require("./config/NowebEngineConfigService");
const WPPEngineConfigService_1 = require("./config/WPPEngineConfigService");
const WebJSEngineConfigService_1 = require("./config/WebJSEngineConfigService");
const media_local_storage_module_1 = require("./media/local/media.local.storage.module");
const MediaLocalStorageConfig_1 = require("./media/local/MediaLocalStorageConfig");
const media_psql_storage_module_1 = require("./media/psql/media.psql.storage.module");
const media_s3_storage_module_1 = require("./media/s3/media.s3.storage.module");
const http_paths_module_1 = require("../plugins/http.paths.module");
const HttpPathsService_1 = require("../plugins/HttpPathsService");
const app_bootstrap_module_1 = require("../plugins/app.bootstrap.module");
const session_plugins_module_1 = require("../plugins/session.plugins.module");
const dashboard_config_1 = require("../modules/waha-dashboard/dashboard.config");
const dashboard_module_1 = require("../modules/waha-dashboard/dashboard.module");
const swagger_config_1 = require("../modules/waha-swagger/swagger.config");
const swagger_module_enabled_1 = require("../modules/waha-swagger/swagger.module.enabled");
const maintain_online_status_config_1 = require("../modules/waha-maintain-online-status/maintain-online-status.config");
const maintain_online_status_module_1 = require("../modules/waha-maintain-online-status/maintain-online-status.module");
const wid_jid_plugins_1 = require("../modules/waha-wid-jid/wid-jid.plugins");
const message_source_module_1 = require("../modules/waha-message-source/message-source.module");
const prometheus_config_1 = require("../modules/waha-prometheus/prometheus.config");
const prometheus_module_1 = require("../modules/waha-prometheus/prometheus.module");
const webhook_module_1 = require("../modules/waha-webhook/webhook.module");
const session_runtime_info_module_1 = require("../modules/waha-session-runtime-info/session-runtime-info.module");
const wid_jid_module_1 = require("../modules/waha-wid-jid/wid-jid.module");
const wid_suffix_module_1 = require("../modules/waha-wid-suffix/wid-suffix.module");
const CheckFreeDiskSpaceIndicator_1 = require("./health/CheckFreeDiskSpaceIndicator");
const MongoStoreHealthIndicator_1 = require("./health/MongoStoreHealthIndicator");
const ChannelsInfoServiceCore_1 = require("./services/ChannelsInfoServiceCore");
const helpers_1 = require("../helpers");
const BufferJsonReplacerInterceptor_1 = require("../nestjs/BufferJsonReplacerInterceptor");
const HttpsExpress_1 = require("../nestjs/HttpsExpress");
const logging_1 = require("../utils/logging");
const Joi = require("joi");
const nestjs_pino_1 = require("nestjs-pino");
const nestjs_pino_2 = require("nestjs-pino");
const auth_controller_1 = require("../api/auth.controller");
const calls_controller_1 = require("../api/calls.controller");
const chats_controller_1 = require("../api/chats.controller");
const chatting_controller_1 = require("../api/chatting.controller");
const contacts_controller_1 = require("../api/contacts.controller");
const events_controller_1 = require("../api/events.controller");
const groups_controller_1 = require("../api/groups.controller");
const health_controller_1 = require("../api/health.controller");
const labels_controller_1 = require("../api/labels.controller");
const media_controller_1 = require("../api/media.controller");
const ping_controller_1 = require("../api/ping.controller");
const presence_controller_1 = require("../api/presence.controller");
const screenshot_controller_1 = require("../api/screenshot.controller");
const sessions_controller_1 = require("../api/sessions.controller");
const status_controller_1 = require("../api/status.controller");
const version_controller_1 = require("../api/version.controller");
const config_service_1 = require("../config.service");
const manager_abc_1 = require("./abc/manager.abc");
const WAHAHealthCheckService_1 = require("./abc/WAHAHealthCheckService");
const ApiKeyAuthFactory_1 = require("./auth/ApiKeyAuthFactory");
const EngineConfigService_1 = require("./config/EngineConfigService");
const WAHAHealthCheckServiceCore_1 = require("./health/WAHAHealthCheckServiceCore");
const manager_core_1 = require("./manager.core");
const casl_ability_1 = require("./auth/casl.ability");
const policies_guard_1 = require("./auth/policies.guard");
const ApiKeyAuthService_1 = require("./auth/ApiKeyAuthService");
const SessionService_1 = require("./services/SessionService");
exports.IMPORTS_CORE = [
    ...apps_module_1.AppsModuleExports.imports,
    nestjs_pino_1.LoggerModule.forRootAsync({
        imports: [http_paths_module_1.HttpPathsModule],
        inject: [HttpPathsService_1.HttpPathsService],
        useFactory: (httpPaths) => {
            return {
                renameContext: 'name',
                pinoHttp: {
                    level: (0, logging_1.getPinoLogLevel)(),
                    useLevel: (0, logging_1.getPinoHttpUseLevel)(),
                    transport: (0, logging_1.getPinoTransport)(),
                    autoLogging: {
                        ignore: (req) => httpPaths.isAccessLogIgnored(req.url),
                    },
                    redact: {
                        paths: ['req.query["x-api-key"]'],
                        censor: '[REDACTED]',
                    },
                    customAttributeKeys: { req: 'req', res: 'res' },
                    serializers: {
                        req: (req) => ({
                            method: req.method,
                            url: (0, logging_1.redactUrlParams)('x-api-key', req.url, req.query),
                            query: req.query,
                            params: req.params,
                        }),
                        res: (res) => ({
                            statusCode: res.statusCode,
                        }),
                    },
                },
            };
        },
    }),
    config_1.ConfigModule.forRoot({
        isGlobal: true,
        validationSchema: Joi.object({
            WHATSAPP_API_SCHEMA: Joi.string().valid('http', 'https').default('http'),
        }),
    }),
    passport_1.PassportModule,
    terminus_1.TerminusModule,
    app_bootstrap_module_1.AppBootstrapModule,
    http_paths_module_1.HttpPathsModule,
    session_plugins_module_1.SessionPluginsModule,
    session_runtime_info_module_1.SessionRuntimeInfoModule,
    webhook_module_1.WebhookModule,
    message_source_module_1.MessageSourceModule,
    wid_suffix_module_1.WidSuffixModule,
    config_1.ConditionalModule.registerWhen(wid_jid_module_1.WidJIDModule, wid_jid_plugins_1.isJidEngine, {
        debug: (0, logging_1.isDebugEnabled)(),
    }),
    config_1.ConditionalModule.registerWhen(maintain_online_status_module_1.MaintainOnlineStatusModule, maintain_online_status_config_1.isPresenceAutoOnlineEnabled, { debug: (0, logging_1.isDebugEnabled)() }),
    config_1.ConditionalModule.registerWhen(prometheus_module_1.PrometheusModule, prometheus_config_1.isPrometheusEnabled, {
        debug: (0, logging_1.isDebugEnabled)(),
    }),
    config_1.ConditionalModule.registerWhen(dashboard_module_1.DashboardModule, dashboard_config_1.isDashboardEnabled, {
        debug: (0, logging_1.isDebugEnabled)(),
    }),
    config_1.ConditionalModule.registerWhen(swagger_module_enabled_1.SwaggerEnabledModule, swagger_config_1.isSwaggerEnabled, {
        debug: (0, logging_1.isDebugEnabled)(),
    }),
];
const IMPORTS_MEDIA = [
    config_1.ConfigModule.forRoot({
        validationSchema: Joi.object({
            WAHA_MEDIA_STORAGE: Joi.string()
                .valid('LOCAL', 'S3', 'POSTGRESQL')
                .default('LOCAL'),
        }),
    }),
    config_1.ConditionalModule.registerWhen(media_local_storage_module_1.MediaLocalStorageModule, (env) => !env['WAHA_MEDIA_STORAGE'] || env['WAHA_MEDIA_STORAGE'] == 'LOCAL', { debug: (0, logging_1.isDebugEnabled)() }),
    config_1.ConditionalModule.registerWhen(media_s3_storage_module_1.MediaS3StorageModule, (env) => env['WAHA_MEDIA_STORAGE'] == 'S3', { debug: (0, logging_1.isDebugEnabled)() }),
    config_1.ConditionalModule.registerWhen(media_psql_storage_module_1.MediaPsqlStorageModule, (env) => env['WAHA_MEDIA_STORAGE'] == 'POSTGRESQL', { debug: (0, logging_1.isDebugEnabled)() }),
];
exports.IMPORTS = [...exports.IMPORTS_CORE, ...IMPORTS_MEDIA];
exports.CONTROLLERS = [
    auth_controller_1.AuthController,
    apikeys_controller_1.ApiKeysController,
    sessions_controller_1.SessionsController,
    profile_controller_1.ProfileController,
    chatting_controller_1.ChattingController,
    chats_controller_1.ChatsController,
    calls_controller_1.CallsController,
    channels_controller_1.ChannelsController,
    status_controller_1.StatusController,
    labels_controller_1.LabelsController,
    contacts_controller_1.ContactsController,
    contacts_session_controller_1.ContactsSessionController,
    lids_controller_1.LidsController,
    groups_controller_1.GroupsController,
    presence_controller_1.PresenceController,
    screenshot_controller_1.ScreenshotController,
    events_controller_1.EventsController,
    ping_controller_1.PingController,
    health_controller_1.HealthController,
    server_controller_1.ServerController,
    server_debug_controller_1.ServerDebugController,
    version_controller_1.VersionController,
    media_controller_1.MediaController,
    ...apps_module_1.AppsModuleExports.controllers,
];
exports.PROVIDERS_BASE = [
    {
        provide: core_1.APP_INTERCEPTOR,
        useClass: BufferJsonReplacerInterceptor_1.BufferJsonReplacerInterceptor,
    },
    WebJSEngineConfigService_1.WebJSEngineConfigService,
    WPPEngineConfigService_1.WPPEngineConfigService,
    GowsEngineConfigService_1.GowsEngineConfigService,
    NowebEngineConfigService_1.NowebEngineConfigService,
    config_service_1.WhatsappConfigService,
    EngineConfigService_1.EngineConfigService,
    websocket_gateway_core_1.WebsocketGatewayCore,
    MediaLocalStorageConfig_1.MediaLocalStorageConfig,
    MongoStoreHealthIndicator_1.MongoStoreHealthIndicator,
    CheckFreeDiskSpaceIndicator_1.CheckFreeDiskSpaceIndicator,
    WebSocketAuth_1.WebSocketAuth,
    apiKey_strategy_1.ApiKeyStrategy,
    ApiKeyAuthService_1.ApiKeyAuthService,
    casl_ability_1.CaslAbilityFactory,
    policies_guard_1.PoliciesGuard,
    SessionService_1.SessionService,
    {
        provide: auth_1.IApiKeyAuth,
        useFactory: ApiKeyAuthFactory_1.ApiKeyAuthFactory,
        inject: [config_service_1.WhatsappConfigService, nestjs_pino_2.Logger],
    },
    ...apps_module_1.AppsModuleExports.providers,
];
exports.PROVIDERS = [
    {
        provide: manager_abc_1.SessionManager,
        useClass: manager_core_1.SessionManagerCore,
    },
    {
        provide: WAHAHealthCheckService_1.WAHAHealthCheckService,
        useClass: WAHAHealthCheckServiceCore_1.WAHAHealthCheckServiceCore,
    },
    ChannelsInfoServiceCore_1.ChannelsInfoServiceCore,
    ...exports.PROVIDERS_BASE,
];
let AppModuleCore = class AppModuleCore {
    constructor(config, httpPaths) {
        this.config = config;
        this.httpPaths = httpPaths;
        this.startTimestamp = Date.now();
        this.httpPaths.register({ prefix: '/ping', include: { accessLog: false, authBasic: false } }, { prefix: '/api/', include: { authBasic: false } }, { prefix: 'api', include: { authApiKey: true } }, { prefix: '/health', include: { authBasic: false } }, { prefix: 'health', include: { authApiKey: true } }, { prefix: '/ws', include: { authBasic: false } });
        for (const path of this.config.getExcludedFullPaths()) {
            this.httpPaths.register({ prefix: path, include: { authBasic: false } });
        }
    }
    static getHttpsOptions(logger) {
        const httpsEnabled = (0, helpers_1.parseBool)(process.env.WAHA_HTTPS_ENABLED);
        if (!httpsEnabled) {
            return undefined;
        }
        const httpsExpress = new HttpsExpress_1.HttpsExpress(logger);
        return httpsExpress.readSync();
    }
    static appReady(app, logger) {
        const httpsEnabled = (0, helpers_1.parseBool)(process.env.WAHA_HTTPS_ENABLED);
        if (!httpsEnabled) {
            return;
        }
        const httpd = app.getHttpServer();
        const httpsExpress = new HttpsExpress_1.HttpsExpress(logger);
        httpsExpress.watchCertChanges(httpd);
    }
    configure(consumer) {
        const exclude = this.config.getExcludedPaths();
        consumer
            .apply(api_key_auth_middleware_1.ApiKeyAuthMiddleware)
            .exclude(...exclude)
            .forRoutes(...this.httpPaths.apiKeyRoutes());
    }
};
exports.AppModuleCore = AppModuleCore;
exports.AppModuleCore = AppModuleCore = __decorate([
    (0, common_1.Module)({
        imports: exports.IMPORTS,
        controllers: exports.CONTROLLERS,
        providers: exports.PROVIDERS,
    }),
    __metadata("design:paramtypes", [config_service_1.WhatsappConfigService,
        HttpPathsService_1.HttpPathsService])
], AppModuleCore);
//# sourceMappingURL=app.module.core.js.map