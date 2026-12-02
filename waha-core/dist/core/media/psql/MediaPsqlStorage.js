"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaPsqlStorage = void 0;
const IMediaStorage_1 = require("../IMediaStorage");
const PsqlFileRepository_1 = require("../../storage/psql/PsqlFileRepository");
class MediaFileRepository extends PsqlFileRepository_1.PsqlFileRepository {
    get tableName() {
        return 'media';
    }
}
class MediaPsqlStorage {
    constructor(knex, baseUrl, logger) {
        this.knex = knex;
        this.baseUrl = baseUrl;
        this.logger = logger;
        this.repository = new MediaFileRepository(knex, logger);
    }
    async init() {
        await this.repository.init();
    }
    getFilepath(data) {
        return `${data.message.id}.${data.file.extension}`;
    }
    async save(buffer, data) {
        const filepath = this.getFilepath(data);
        const metadata = (0, IMediaStorage_1.getMetadata)(data);
        await this.repository.save(filepath, buffer, metadata);
        return true;
    }
    async exists(data) {
        const filepath = this.getFilepath(data);
        return await this.repository.exists(filepath);
    }
    async fetch(filepath) {
        return await this.repository.fetch(filepath);
    }
    async remove(filepath) {
        return await this.repository.delete(filepath);
    }
    async getStorageData(data) {
        const filepath = this.getFilepath(data);
        const url = `${this.baseUrl}${data.session}/${filepath}`;
        return { url: url };
    }
    async purge() {
        this.logger.debug('Purging S3 bucket is not supported');
    }
    async close() {
        await this.knex.destroy();
    }
}
exports.MediaPsqlStorage = MediaPsqlStorage;
//# sourceMappingURL=MediaPsqlStorage.js.map