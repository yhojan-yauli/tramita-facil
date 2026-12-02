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
exports.MaintainOnlineStatusConfigService = void 0;
exports.isPresenceAutoOnlineEnabled = isPresenceAutoOnlineEnabled;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const helpers_1 = require("../../helpers");
function isPresenceAutoOnlineEnabled(env) {
    const value = env['WAHA_PRESENCE_AUTO_ONLINE'];
    if (!value) {
        return true;
    }
    return (0, helpers_1.parseBool)(value);
}
let MaintainOnlineStatusConfigService = class MaintainOnlineStatusConfigService {
    constructor(configService) {
        this.configService = configService;
    }
    get duration() {
        const seconds = parseInt(this.configService.get('WAHA_PRESENCE_AUTO_ONLINE_DURATION_SECONDS')) || 90;
        return seconds * 1000;
    }
};
exports.MaintainOnlineStatusConfigService = MaintainOnlineStatusConfigService;
exports.MaintainOnlineStatusConfigService = MaintainOnlineStatusConfigService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MaintainOnlineStatusConfigService);
//# sourceMappingURL=maintain-online-status.config.js.map