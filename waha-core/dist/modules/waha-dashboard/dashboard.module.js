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
exports.DashboardModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const serve_static_1 = require("@nestjs/serve-static");
const basicAuth_1 = require("../../core/auth/basicAuth");
const dashboard_config_1 = require("./dashboard.config");
const http_paths_module_1 = require("../../plugins/http.paths.module");
const HttpPathsService_1 = require("../../plugins/HttpPathsService");
const path_1 = require("path");
let DashboardModule = class DashboardModule {
    constructor(config, httpPaths) {
        this.config = config;
        httpPaths.register({ prefix: this.config.dashboardUri, include: { authBasic: false } }, { prefix: this.config.dashboardUri + '/', include: { accessLog: false } });
    }
    configure(consumer) {
        const credentials = this.config.credentials;
        if (credentials) {
            const username = credentials[0];
            const password = credentials[1];
            consumer
                .apply((0, basicAuth_1.BasicAuthFunction)(username, password))
                .forRoutes('dashboard');
        }
    }
};
exports.DashboardModule = DashboardModule;
exports.DashboardModule = DashboardModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                validationSchema: dashboard_config_1.DashboardEnvSchema,
            }),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '..', '..', 'dashboard'),
                serveRoot: (0, dashboard_config_1.getDashboardUri)(),
            }),
            http_paths_module_1.HttpPathsModule,
        ],
        providers: [dashboard_config_1.DashboardConfigService],
        exports: [dashboard_config_1.DashboardConfigService],
    }),
    __metadata("design:paramtypes", [dashboard_config_1.DashboardConfigService,
        HttpPathsService_1.HttpPathsService])
], DashboardModule);
//# sourceMappingURL=dashboard.module.js.map