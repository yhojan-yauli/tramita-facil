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
exports.MessageSourceModule = void 0;
const common_1 = require("@nestjs/common");
const message_source_plugins_1 = require("./message-source.plugins");
const session_plugins_module_1 = require("../../plugins/session.plugins.module");
const SessionPluginsService_1 = require("../../plugins/SessionPluginsService");
let MessageSourceModule = class MessageSourceModule {
    constructor(sessionPlugins, provider) {
        sessionPlugins.register(provider);
    }
};
exports.MessageSourceModule = MessageSourceModule;
exports.MessageSourceModule = MessageSourceModule = __decorate([
    (0, common_1.Module)({
        imports: [session_plugins_module_1.SessionPluginsModule],
        providers: [message_source_plugins_1.MessageSourcePluginsProvider],
    }),
    __metadata("design:paramtypes", [SessionPluginsService_1.SessionPluginsService,
        message_source_plugins_1.MessageSourcePluginsProvider])
], MessageSourceModule);
//# sourceMappingURL=message-source.module.js.map