"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RemoteAuth = void 0;
const promiseTimeout_1 = require("../../../utils/promiseTimeout");
const SinglePeriodicJobRunner_1 = require("../../../utils/SinglePeriodicJobRunner");
const path = require("path");
const pino_1 = require("pino");
const whatsapp_web_js_1 = require("whatsapp-web.js");
const prettyBytes = require('pretty-bytes');
let fs;
try {
    fs = require('fs-extra');
}
catch (_a) {
    fs = undefined;
}
async function isValidPath(path) {
    try {
        await fs.promises.access(path);
        return true;
    }
    catch (_a) {
        return false;
    }
}
async function getFilesizeInBytes(filename) {
    const stats = await fs.promises.lstat(filename).catch(() => null);
    if (!stats) {
        return;
    }
    return stats.size;
}
class RemoteAuth {
    constructor({ clientId, dataPath, store, backupSyncIntervalMs, logger, zipper } = {
        clientId: 'default',
        dataPath: undefined,
        store: null,
        backupSyncIntervalMs: 60000,
        zipper: undefined,
        logger: undefined,
    }) {
        this.REQUIRED_DIRS = ['Default', 'IndexedDB', 'Local Storage'];
        this.INITIAL_DELAY_MS = 60000;
        if (!fs)
            throw new Error('Optional Dependencies [fs-extra] are required to use RemoteAuth. Make sure to run npm install correctly and remove the --no-optional flag');
        const idRegex = /^[-_\w]+$/i;
        if (clientId && !idRegex.test(clientId)) {
            throw new Error('Invalid clientId. Only alphanumeric characters, underscores and hyphens are allowed.');
        }
        if (!backupSyncIntervalMs || backupSyncIntervalMs < 60000) {
            throw new Error('Invalid backupSyncIntervalMs. Accepts values starting from 60000ms {1 minute}.');
        }
        if (!store)
            throw new Error('Remote database store is required.');
        this.store = store;
        this.clientId = clientId;
        this.dataPath = path.resolve(dataPath || './.wwebjs_auth/');
        this.tempDir = `${this.dataPath}/wwebjs_temp_session_${this.clientId}`;
        this.zipper = zipper;
        this.logger = logger || (0, pino_1.default)({ name: RemoteAuth.name });
        this.backupSyncRunner = new SinglePeriodicJobRunner_1.SinglePeriodicJobRunner('RemoteAuth Backup Sync', backupSyncIntervalMs, this.logger);
    }
    get compressedSessionPath() {
        return `${this.sessionName}.zip`;
    }
    setup(client) {
        this.client = client;
    }
    async afterBrowserInitialized() {
        return;
    }
    async onAuthenticationNeeded() {
        return {
            failed: false,
            restart: false,
            failureEventPayload: undefined,
        };
    }
    async getAuthEventPayload() {
        return;
    }
    async beforeBrowserInitialized() {
        const puppeteerOpts = this.client.options.puppeteer;
        const sessionDirName = this.clientId
            ? `RemoteAuth-${this.clientId}`
            : 'RemoteAuth';
        const dirPath = path.join(this.dataPath, sessionDirName);
        if (puppeteerOpts.userDataDir && puppeteerOpts.userDataDir !== dirPath) {
            throw new Error('RemoteAuth is not compatible with a user-supplied userDataDir.');
        }
        this.userDataDir = dirPath;
        this.logger.debug(`User data dir: ${this.userDataDir}`);
        this.sessionName = sessionDirName;
        this.logger.debug(`Session name: ${this.sessionName}`);
        await this.extractRemoteSession();
        await this.removeSingletonFiles(dirPath);
        this.client.options.puppeteer = Object.assign(Object.assign({}, puppeteerOpts), { userDataDir: dirPath });
    }
    async removeSingletonFiles(dir) {
        const files = await fs.promises.readdir(dir);
        for (const file of files) {
            if (file.startsWith('Singleton')) {
                const filePath = path.join(dir, file);
                try {
                    await fs.promises.rm(filePath, {
                        maxRetries: 4,
                        recursive: true,
                        force: true,
                    });
                }
                catch (err) {
                    this.logger.error(err, `Error deleting: ${filePath}`);
                }
            }
        }
    }
    async logout() {
        await this.disconnect();
        await this.destroy();
    }
    async destroy() {
        this.backupSyncRunner.stop();
        if (this.store.close) {
            await this.store.close();
        }
    }
    async disconnect() {
        await this.deleteRemoteSession();
        await this.deleteLocalSession();
    }
    async afterAuthReady() {
        const sessionExists = await this.store.sessionExists({
            session: this.sessionName,
        });
        if (!sessionExists) {
            await (0, promiseTimeout_1.sleep)(this.INITIAL_DELAY_MS);
            await this.storeRemoteSession();
            this.client.emit(whatsapp_web_js_1.Events.REMOTE_SESSION_SAVED);
        }
        this.backupSyncRunner.start(async () => {
            await this.storeRemoteSession();
        });
    }
    async storeRemoteSession() {
        const pathExists = await isValidPath(this.userDataDir);
        if (!pathExists) {
            this.logger.warn('User data dir does not exist. Skipping session backup.');
            return;
        }
        await this.compressSession();
        await this.store.save({ session: this.sessionName });
        await this.removePathSilently(this.compressedSessionPath);
        await this.removePathSilently(this.tempDir);
    }
    async extractRemoteSession() {
        await this.removePathSilently(this.userDataDir);
        const sessionExists = await this.store.sessionExists({
            session: this.sessionName,
        });
        if (!sessionExists) {
            fs.mkdirSync(this.userDataDir, { recursive: true });
            return;
        }
        await this.store.extract({
            session: this.sessionName,
            path: this.compressedSessionPath,
        });
        await this.removePathSilently(this.userDataDir);
        await this.unCompressSession();
        await this.removePathSilently(this.compressedSessionPath);
    }
    async deleteRemoteSession() {
        const sessionExists = await this.store.sessionExists({
            session: this.sessionName,
        });
        if (sessionExists)
            await this.store.delete({ session: this.sessionName });
    }
    async deleteLocalSession() {
        await this.removePathSilently(this.userDataDir);
    }
    async compressSession() {
        const skipSymlinks = async (src) => {
            try {
                const lstat = await fs.promises.lstat(src);
                return !lstat.isSymbolicLink();
            }
            catch (_a) {
                return false;
            }
        };
        await fs.copy(this.userDataDir, this.tempDir, { filter: skipSymlinks });
        await this.deleteMetadata();
        this.logger.debug('Compressing session...');
        await this.zipper.compress(this.tempDir, this.compressedSessionPath);
        this.logger.debug('Session compressed.');
        const zipSize = await getFilesizeInBytes(this.compressedSessionPath);
        this.logger.debug(`Session archive size: ${prettyBytes(zipSize)}`);
    }
    async unCompressSession() {
        const zipSize = await getFilesizeInBytes(this.compressedSessionPath);
        this.logger.debug(`Restored Session archive size: ${prettyBytes(zipSize)}`);
        this.logger.debug('Uncompressing session...');
        await this.zipper.uncompress(this.compressedSessionPath, this.userDataDir);
        this.logger.debug('Session uncompressed.');
    }
    async deleteMetadata() {
        const sessionDirs = [this.tempDir, path.join(this.tempDir, 'Default')];
        for (const dir of sessionDirs) {
            const sessionFiles = await fs.promises.readdir(dir);
            for (const element of sessionFiles) {
                if (this.REQUIRED_DIRS.includes(element)) {
                    continue;
                }
                const dirElement = path.join(dir, element);
                await this.removePathSilently(dirElement);
            }
        }
    }
    async removePathSilently(path) {
        const exists = await isValidPath(path);
        if (!exists) {
            return;
        }
        try {
            await fs.promises.rm(path, {
                maxRetries: 4,
                recursive: true,
                force: true,
            });
        }
        catch (err) {
            this.logger.error(err, `Error deleting: ${path}`);
        }
    }
}
exports.RemoteAuth = RemoteAuth;
//# sourceMappingURL=RemoteAuth.js.map