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
exports.SwaggerEnabledModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const swagger_config_1 = require("./swagger.config");
const SwaggerConfigurator_1 = require("./SwaggerConfigurator");
const app_bootstrap_module_1 = require("../../plugins/app.bootstrap.module");
const AppBootstrapService_1 = require("../../plugins/AppBootstrapService");
const webhooks_1 = require("../../structures/webhooks");
let SwaggerEnabledModule = class SwaggerEnabledModule {
    constructor(bootstrap) {
        bootstrap.register(function configureSwagger(app) {
            const configurator = new SwaggerConfigurator_1.SwaggerConfigurator(app);
            configurator.configure(webhooks_1.WAHA_WEBHOOKS);
        });
    }
};
exports.SwaggerEnabledModule = SwaggerEnabledModule;
exports.SwaggerEnabledModule = SwaggerEnabledModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                validationSchema: swagger_config_1.SwaggerEnvSchema,
            }),
            app_bootstrap_module_1.AppBootstrapModule,
        ],
        providers: [swagger_config_1.SwaggerConfigService],
        exports: [swagger_config_1.SwaggerConfigService],
    }),
    __metadata("design:paramtypes", [AppBootstrapService_1.AppBootstrapService])
], SwaggerEnabledModule);
//# sourceMappingURL=swagger.module.enabled.js.map