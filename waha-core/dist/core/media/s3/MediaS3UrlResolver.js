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
exports.S3ProxyUrl = exports.S3Url = exports.MediaS3UrlResolver = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const common_1 = require("@nestjs/common");
const config_service_1 = require("../../../config.service");
class MediaS3UrlResolver {
}
exports.MediaS3UrlResolver = MediaS3UrlResolver;
let S3Url = class S3Url extends MediaS3UrlResolver {
    constructor(client) {
        super();
        this.client = client;
        this.PRESIGN_EXPIRES = 3600;
    }
    async resolve(file) {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: file.bucket,
            Key: file.key,
        });
        return await (0, s3_request_presigner_1.getSignedUrl)(this.client, command, {
            expiresIn: this.PRESIGN_EXPIRES,
        });
    }
};
exports.S3Url = S3Url;
exports.S3Url = S3Url = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [client_s3_1.S3Client])
], S3Url);
let S3ProxyUrl = class S3ProxyUrl extends MediaS3UrlResolver {
    constructor(config) {
        super();
        this.config = config;
        this.url = 'api/s3';
        this.prefix = `${this.config.baseUrl}/${this.url}`;
    }
    async resolve(file) {
        return `${this.prefix}/${file.bucket}/${file.key}`;
    }
};
exports.S3ProxyUrl = S3ProxyUrl;
exports.S3ProxyUrl = S3ProxyUrl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_service_1.WhatsappConfigService])
], S3ProxyUrl);
//# sourceMappingURL=MediaS3UrlResolver.js.map