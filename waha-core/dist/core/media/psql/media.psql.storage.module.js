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
exports.MediaPsqlStorageModule = void 0;
const common_1 = require("@nestjs/common");
const config_service_1 = require("../../../config.service");
const EngineConfigService_1 = require("../../config/EngineConfigService");
const MediaStorageFactory_1 = require("../MediaStorageFactory");
const psql_files_controller_1 = require("./api/psql.files.controller");
const http_paths_module_1 = require("../../../plugins/http.paths.module");
const HttpPathsService_1 = require("../../../plugins/HttpPathsService");
const MediaPsqlStorageConfig_1 = require("./MediaPsqlStorageConfig");
const MediaPsqlStorageFactory_1 = require("./MediaPsqlStorageFactory");
let MediaPsqlStorageModule = class MediaPsqlStorageModule {
    constructor(config, httpPaths) {
        httpPaths.register({
            prefix: config.filesUri + '/',
            include: { accessLog: false, metrics: false },
        });
    }
};
exports.MediaPsqlStorageModule = MediaPsqlStorageModule;
exports.MediaPsqlStorageModule = MediaPsqlStorageModule = __decorate([
    (0, common_1.Module)({
        imports: [http_paths_module_1.HttpPathsModule],
        providers: [
            {
                provide: MediaStorageFactory_1.MediaStorageFactory,
                useExisting: MediaPsqlStorageFactory_1.MediaPsqlStorageFactory,
            },
            MediaPsqlStorageFactory_1.MediaPsqlStorageFactory,
            config_service_1.WhatsappConfigService,
            EngineConfigService_1.EngineConfigService,
            MediaPsqlStorageConfig_1.MediaPsqlStorageConfig,
        ],
        exports: [MediaStorageFactory_1.MediaStorageFactory],
        controllers: [psql_files_controller_1.PsqlFilesController],
    }),
    __metadata("design:paramtypes", [MediaPsqlStorageConfig_1.MediaPsqlStorageConfig, HttpPathsService_1.HttpPathsService])
], MediaPsqlStorageModule);
//# sourceMappingURL=media.psql.storage.module.js.map