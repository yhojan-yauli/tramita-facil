"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaS3Storage = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const IMediaStorage_1 = require("../IMediaStorage");
const lodash = require("lodash");
class MediaS3Storage {
    constructor(client, mediaS3UrlResolver, bucket, log) {
        this.client = client;
        this.mediaS3UrlResolver = mediaS3UrlResolver;
        this.bucket = bucket;
        this.log = log;
        this.ASCII_KEYS = new Set([
            'waha-session',
            'waha-chat-id',
            'waha-message-id',
            'waha-created-at',
        ]);
    }
    async init() {
        await this.createBucketIfNotExist(this.bucket);
    }
    getKey(data) {
        return `${data.session}/${data.message.id}.${data.file.extension}`;
    }
    async save(buffer, data) {
        const key = this.getKey(data);
        let metadata = (0, IMediaStorage_1.getMetadata)(data);
        metadata = encode(metadata, this.ASCII_KEYS);
        const command = new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: buffer,
            ContentType: data.file.mimetype,
            Metadata: metadata,
        });
        await this.client.send(command);
        return true;
    }
    async exists(data) {
        const key = this.getKey(data);
        try {
            await this.client.send(new client_s3_1.HeadObjectCommand({ Bucket: this.bucket, Key: key }));
            return true;
        }
        catch (e) {
            if (e.name === 'NotFound') {
                return false;
            }
            throw e;
        }
    }
    async getStorageData(data) {
        const key = this.getKey(data);
        const url = await this.mediaS3UrlResolver.resolve({
            bucket: this.bucket,
            key: key,
        });
        return {
            url: url,
            s3: {
                Bucket: this.bucket,
                Key: key,
            },
        };
    }
    async purge() {
        this.log.debug('Purging S3 bucket is not supported');
    }
    async createBucketIfNotExist(bucket) {
        if (!(await this.bucketExists(bucket))) {
            await this.createBucket(bucket);
        }
    }
    createBucket(bucket) {
        const command = new client_s3_1.CreateBucketCommand({ Bucket: bucket });
        return this.client.send(command);
    }
    async bucketExists(bucket) {
        const command = new client_s3_1.HeadBucketCommand({ Bucket: bucket });
        try {
            await this.client.send(command);
            return true;
        }
        catch (e) {
            if (e.name === 'NotFound') {
                return false;
            }
            throw e;
        }
    }
    async close() {
        return;
    }
}
exports.MediaS3Storage = MediaS3Storage;
function encode(metadata, ascii) {
    metadata = lodash.cloneDeep(metadata);
    for (const key in metadata) {
        const value = String(metadata[key]);
        if (ascii.has(key)) {
            metadata[key] = value.replace(/[^\x20-\x7E]/g, '');
            continue;
        }
        metadata[key] = encodeURIComponent(value);
    }
    return metadata;
}
//# sourceMappingURL=MediaS3Storage.js.map