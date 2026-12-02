"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppsEnabled = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const nestjs_redis_1 = require("@liaoliaots/nestjs-redis");
const rmutex_1 = require("../modules/rmutex");
const nestjs_1 = require("@bull-board/nestjs");
const express_1 = require("@bull-board/express");
const auth_1 = require("./app_sdk/auth");
const apps_controller_1 = require("./app_sdk/api/apps.controller");
const IAppsService_1 = require("./app_sdk/services/IAppsService");
const AppsEnabledService_1 = require("./app_sdk/services/AppsEnabledService");
const UniqueAppResolver_1 = require("./app_sdk/services/UniqueAppResolver");
const config_1 = require("../core/auth/config");
const AppRuntime_1 = require("./app_sdk/apps/AppRuntime");
const registry_1 = require("./app_sdk/apps/registry");
const http_paths_module_1 = require("../plugins/http.paths.module");
const QUEUES_IMPORTS_REQUIRED = [
    (0, http_paths_module_1.HttpPathsRegistration)({ prefix: '/jobs', include: { authBasic: false } }, { prefix: '/jobs/', include: { authBasic: false, accessLog: false } }),
    bullmq_1.BullModule.forRoot({
        connection: {
            url: process.env.REDIS_URL || 'redis://:redis@localhost:6379',
            maxRetriesPerRequest: null,
        },
        prefix: `waha-${process.env.WAHA_WORKER_ID}`,
    }),
    nestjs_redis_1.RedisModule.forRoot({
        closeClient: true,
        config: {
            url: process.env.REDIS_URL || 'redis://:redis@localhost:6379',
            onClientCreated: async (client) => {
                try {
                    await client.ping();
                }
                catch (err) {
                    console.error('[Redis] Connection failed:', err);
                    process.exit(1);
                }
            },
        },
    }),
    rmutex_1.RMutexModule,
    nestjs_1.BullBoardModule.forRoot({
        route: '/jobs',
        adapter: express_1.ExpressAdapter,
        middleware: (0, auth_1.BullAuthMiddleware)(),
        boardOptions: {
            uiConfig: {
                boardTitle: 'Jobs | WAHA',
                boardLogo: {
                    path: '/dashboard/layout/images/logo-white.svg',
                    width: 35,
                    height: 35,
                },
                favIcon: {
                    default: '/dashboard/favicon.ico',
                    alternative: '/dashboard/favicon.ico',
                },
                miscLinks: [
                    {
                        text: '📊 Dashboard',
                        url: '/dashboard',
                    },
                    {
                        text: '📚 Swagger (OpenAPI)',
                        url: '/',
                    },
                ],
            },
        },
    }),
];
const QUEUES_IMPORTS = AppRuntime_1.AppRuntimeConfig.HasAppsRequiringQueue()
    ? QUEUES_IMPORTS_REQUIRED
    : [];
const ENABLED_APPS = (0, registry_1.GetApps)().filter((app) => AppRuntime_1.AppRuntimeConfig.HasApp(app.name));
exports.AppsEnabled = {
    imports: [
        ...QUEUES_IMPORTS,
        ...ENABLED_APPS.flatMap((app) => app.nestjs.imports),
    ],
    controllers: [
        apps_controller_1.AppsController,
        ...ENABLED_APPS.flatMap((app) => app.nestjs.controllers),
    ],
    providers: [
        {
            provide: IAppsService_1.AppsService,
            useClass: AppsEnabledService_1.AppsEnabledService,
        },
        UniqueAppResolver_1.UniqueAppResolver,
        ...ENABLED_APPS.flatMap((app) => app.nestjs.providers),
    ],
};
function checkApiKey() {
    const key = config_1.Auth.key.value;
    if (!key) {
        return;
    }
    const plain = config_1.Auth.keyplain.value;
    if (!plain) {
        throw Error('WAHA_API_KEY set, please provide WAHA_API_KEY_PLAIN when WAHA_APPS_ENABLED');
    }
}
if (AppRuntime_1.AppRuntimeConfig.HasAppsRequiringPlainKey()) {
    checkApiKey();
}
//# sourceMappingURL=apps.module.enabled.js.map