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
exports.SessionRuntimeInfoModule = void 0;
const common_1 = require("@nestjs/common");
const session_runtime_info_plugins_1 = require("./session-runtime-info.plugins");
const session_plugins_module_1 = require("../../plugins/session.plugins.module");
const SessionPluginsService_1 = require("../../plugins/SessionPluginsService");
let SessionRuntimeInfoModule = class SessionRuntimeInfoModule {
    constructor(sessionPlugins, provider) {
        sessionPlugins.register(provider);
    }
};
exports.SessionRuntimeInfoModule = SessionRuntimeInfoModule;
exports.SessionRuntimeInfoModule = SessionRuntimeInfoModule = __decorate([
    (0, common_1.Module)({
        imports: [session_plugins_module_1.SessionPluginsModule],
        providers: [session_runtime_info_plugins_1.SessionRuntimeInfoPluginsProvider],
    }),
    __metadata("design:paramtypes", [SessionPluginsService_1.SessionPluginsService,
        session_runtime_info_plugins_1.SessionRuntimeInfoPluginsProvider])
], SessionRuntimeInfoModule);
//# sourceMappingURL=session-runtime-info.module.js.map