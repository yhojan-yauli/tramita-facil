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
exports.MediaS3StorageConfig = void 0;
const common_1 = require("@nestjs/common");
const config_service_1 = require("../../../config.service");
const helpers_1 = require("../../../helpers");
let MediaS3StorageConfig = class MediaS3StorageConfig {
    constructor(config) {
        this.config = config;
    }
    get region() {
        const region = this.config.get('WAHA_S3_REGION');
        if (!region) {
            throw new Error('WAHA_S3_REGION is required');
        }
        return region;
    }
    get accessKeyId() {
        const accessKeyId = this.config.get('WAHA_S3_ACCESS_KEY_ID');
        if (!accessKeyId) {
            throw new Error('WAHA_S3_ACCESS_KEY_ID is required');
        }
        return accessKeyId;
    }
    get secretAccessKey() {
        const secretAccessKey = this.config.get('WAHA_S3_SECRET_ACCESS_KEY');
        if (!secretAccessKey) {
            throw new Error('WAHA_S3_SECRET_ACCESS_KEY is required');
        }
        return secretAccessKey;
    }
    get endpoint() {
        return this.config.get('WAHA_S3_ENDPOINT', null);
    }
    get bucket() {
        const bucket = this.config.get('WAHA_S3_BUCKET');
        if (!bucket) {
            throw new Error('WAHA_S3_BUCKET is required');
        }
        return bucket;
    }
    get forcePathStyle() {
        const value = this.config.get('WAHA_S3_FORCE_PATH_STYLE', 'false');
        return (0, helpers_1.parseBool)(value);
    }
    get s3ClientConfig() {
        return {
            region: this.region,
            credentials: {
                accessKeyId: this.accessKeyId,
                secretAccessKey: this.secretAccessKey,
            },
            endpoint: this.endpoint,
            forcePathStyle: this.forcePathStyle,
        };
    }
    get s3ProxyFiles() {
        const value = this.config.get('WAHA_S3_PROXY_FILES', 'false');
        return (0, helpers_1.parseBool)(value);
    }
};
exports.MediaS3StorageConfig = MediaS3StorageConfig;
exports.MediaS3StorageConfig = MediaS3StorageConfig = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_service_1.WhatsappConfigService])
], MediaS3StorageConfig);
//# sourceMappingURL=MediaS3StorageConfig.js.map