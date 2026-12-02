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
exports.NowebEngineConfigService = exports.WAVersionAutoMode = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const waversion_1 = require("../engines/noweb/waversion");
const helpers_1 = require("../../helpers");
const esm_1 = require("../../vendor/esm");
const nestjs_pino_1 = require("nestjs-pino");
var WAVersionAutoMode;
(function (WAVersionAutoMode) {
    WAVersionAutoMode["WEB"] = "auto-web";
    WAVersionAutoMode["BAILEYS"] = "auto-baileys";
})(WAVersionAutoMode || (exports.WAVersionAutoMode = WAVersionAutoMode = {}));
const FETCH_WA_VERSION_TIMEOUT_MS = 15000;
let NowebEngineConfigService = class NowebEngineConfigService {
    constructor(configService, logger) {
        this.configService = configService;
        this.logger = logger;
        this.config = null;
    }
    async getConfig() {
        if (!this.config) {
            const version = await this.resolveWaVersion();
            this.config = { waVersion: version };
        }
        return this.config;
    }
    async resolveWaVersion() {
        const env = this.configService.get('WAHA_NOWEB_WA_VERSION', '');
        const wahaversion = esm_1.default.b.DEFAULT_CONNECTION_CONFIG.version;
        const force = (0, helpers_1.parseBool)(this.configService.get('WAHA_NOWEB_WA_VERSION_FORCE', 'false'));
        const options = {
            signal: AbortSignal.timeout(FETCH_WA_VERSION_TIMEOUT_MS),
        };
        let version = null;
        switch (env) {
            case WAVersionAutoMode.WEB: {
                const value = await esm_1.default.b.fetchLatestWaWebVersion(options);
                if (!value.isLatest) {
                    this.logger.warn(`WAHA_NOWEB_WA_VERSION='${env}' - failed to fetch the latest WhatsApp Web version: ${value.error}`);
                    return wahaversion;
                }
                this.logger.info(`WAHA_NOWEB_WA_VERSION='${env}' - fetched the latest WhatsApp Web version: ${(0, waversion_1.formatWaVersion)(value.version)}`);
                version = value.version;
                break;
            }
            case WAVersionAutoMode.BAILEYS: {
                const value = await esm_1.default.b.fetchLatestBaileysVersion(options);
                if (!value.isLatest) {
                    this.logger.warn(`WAHA_NOWEB_WA_VERSION='${env}' - failed to fetch the latest WhatsApp Web version: ${value.error}`);
                    return wahaversion;
                }
                this.logger.info(`WAHA_NOWEB_WA_VERSION='${env}' - fetched the latest WhatsApp Web version: ${(0, waversion_1.formatWaVersion)(value.version)}`);
                version = value.version;
                break;
            }
            case '':
                break;
            default:
                version = (0, waversion_1.parseWaVersion)(env);
        }
        if (!version && env) {
            this.logger.warn(`WAHA_NOWEB_WA_VERSION='${env}' - invalid format, expected 'x.y.z', '${WAVersionAutoMode.WEB}' or '${WAVersionAutoMode.BAILEYS}'.`);
            return wahaversion;
        }
        if (!version && force) {
            this.logger.warn(`WAHA_NOWEB_WA_VERSION_FORCE is set, but WAHA_NOWEB_WA_VERSION is not.`);
            return wahaversion;
        }
        if (!version) {
            return wahaversion;
        }
        if (force && version) {
            this.logger.debug(`Using WAHA_NOWEB_WA_VERSION because of WAHA_NOWEB_WA_VERSION_FORCE.`);
            return version;
        }
        if ((0, waversion_1.isWaVersionHigher)(wahaversion, version)) {
            this.logger.debug(`Built-in wa.version is higher than WAHA_NOWEB_WA_VERSION, using built-in version.`);
            return wahaversion;
        }
        return version;
    }
};
exports.NowebEngineConfigService = NowebEngineConfigService;
exports.NowebEngineConfigService = NowebEngineConfigService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, nestjs_pino_1.InjectPinoLogger)('NowebEngineConfigService')),
    __metadata("design:paramtypes", [config_1.ConfigService,
        nestjs_pino_1.PinoLogger])
], NowebEngineConfigService);
//# sourceMappingURL=NowebEngineConfigService.js.map