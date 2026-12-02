"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaLocalStorage = void 0;
const enums_dto_1 = require("../../../structures/enums.dto");
const fsp = require("fs/promises");
const path = require("path");
const fs = require("fs");
const files_1 = require("../../../utils/files");
const promiseTimeout_1 = require("../../../utils/promiseTimeout");
const writeFileAtomic = require('write-file-atomic');
class MediaLocalStorage {
    constructor(log, filesFolder, baseUrl, lifetimeSeconds) {
        this.log = log;
        this.filesFolder = filesFolder;
        this.baseUrl = baseUrl;
        this.lifetimeMs = lifetimeSeconds * enums_dto_1.SECOND;
        if (this.lifetimeMs === 0) {
            this.log.info('Files lifetime is 0, files will not be removed');
        }
    }
    async init() {
        return;
    }
    async exists(data) {
        const filepath = this.getFullPath(data);
        return await (0, files_1.fileExists)(filepath);
    }
    async save(buffer, data) {
        const filepath = this.getFullPath(data);
        const folder = path.dirname(filepath);
        await fsp.mkdir(folder, { recursive: true });
        await writeFileAtomic(filepath, buffer);
        this.postponeRemoval(filepath);
        return true;
    }
    async getStorageData(data) {
        const filename = this.getKey(data);
        const url = this.baseUrl + filename;
        return { url };
    }
    async purge() {
        if (this.lifetimeMs === 0) {
            this.log.info('No need to purge files with lifetime 0');
            return;
        }
        if (!fs.existsSync(this.filesFolder)) {
            fs.mkdirSync(this.filesFolder);
            this.log.info(`Directory '${this.filesFolder}' created from scratch`);
            return;
        }
        const now = Date.now();
        const entries = await fsp.readdir(this.filesFolder, { recursive: true });
        for (const entry of entries) {
            try {
                const filepath = path.join(this.filesFolder, entry);
                const stat = await fsp.stat(filepath);
                if (!stat.isFile()) {
                    continue;
                }
                const age = now - stat.mtimeMs;
                const expired = age >= this.lifetimeMs;
                const left = this.lifetimeMs - age;
                const jitter = Math.random() * 10 * enums_dto_1.SECOND;
                const remaining = expired ? jitter : left;
                this.postponeRemoval(filepath, remaining);
            }
            catch (err) {
                this.log.warn(err, `Failed to schedule removal for file ${entry}`);
            }
        }
    }
    getKey(data) {
        return `${data.session}/${data.message.id}.${data.file.extension}`;
    }
    getFullPath(data) {
        const filepath = this.getKey(data);
        return path.resolve(`${this.filesFolder}/${filepath}`);
    }
    postponeRemoval(filepath, delayMs = null) {
        if (this.lifetimeMs === 0) {
            return;
        }
        const delay = delayMs !== null && delayMs !== void 0 ? delayMs : this.lifetimeMs;
        (0, promiseTimeout_1.setLongTimeout)(() => fs.unlink(filepath, () => {
            this.log.debug(`File ${filepath} was removed`);
        }), delay).unref();
    }
    async close() {
        return;
    }
}
exports.MediaLocalStorage = MediaLocalStorage;
//# sourceMappingURL=MediaLocalStorage.js.map