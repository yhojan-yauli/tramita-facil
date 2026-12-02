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
exports.WPPEngineConfigService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let WPPEngineConfigService = class WPPEngineConfigService {
    constructor(configService) {
        this.configService = configService;
    }
    getConfig() {
        let webVersion = this.configService.get('WAHA_WPP_WEB_VERSION', undefined);
        if (!webVersion) {
            webVersion = this.configService.get('WAHA_WEBJS_WEB_VERSION', undefined);
        }
        return {
            webVersion: webVersion,
            puppeteerArgs: this.getPuppeterArgs(),
        };
    }
    getPuppeterArgs() {
        let args = this.configService.get('WAHA_WPP_PUPPETER_ARGS', '');
        if (!args) {
            args = this.configService.get('WAHA_WEBJS_PUPPETER_ARGS', '');
        }
        return args
            .split(' ')
            .map((arg) => arg.trim())
            .filter(Boolean);
    }
};
exports.WPPEngineConfigService = WPPEngineConfigService;
exports.WPPEngineConfigService = WPPEngineConfigService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], WPPEngineConfigService);
//# sourceMappingURL=WPPEngineConfigService.js.map