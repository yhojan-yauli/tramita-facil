"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoWebMongoDbAuth = void 0;
const esm_1 = require("../../../../../vendor/esm");
const AsyncLock = require('async-lock');
function mongoKey(id) {
    return id.replace(/\./g, '-');
}
class NoWebMongoDbAuth {
    constructor(db) {
        this.db = db;
        this.collection = this.db.collection('auth');
        this.lock = new AsyncLock({
            timeout: 5000,
            maxPending: Infinity,
            maxExecutionTime: 60000,
        });
        this.document = null;
    }
    async init() {
        await this.ensureIndexes();
        this.document = await this.loadLegacyDocument();
        const creds = await this.readData('creds');
        this.creds = creds || (0, esm_1.default.b.initAuthCreds)();
    }
    async ensureIndexes() {
        await this.collection.createIndex({ key: 1 }, { unique: true });
    }
    serialize(data) {
        return JSON.parse(JSON.stringify(data, esm_1.default.b.BufferJSON.replacer));
    }
    deserialize(data) {
        if (data === null || data === undefined) {
            return null;
        }
        const json = JSON.stringify(data);
        if (!json) {
            return null;
        }
        return JSON.parse(json, esm_1.default.b.BufferJSON.reviver);
    }
    async loadLegacyDocument() {
        return this.collection.findOne({ data: { $exists: false } });
    }
    async readFromLegacy(field, key) {
        if (!this.document) {
            return null;
        }
        if (!(key in this.document)) {
            return null;
        }
        try {
            const value = this.deserialize(this.document[key]);
            if (value === null || value === undefined) {
                return null;
            }
            await this.writeData(value, field);
            return value;
        }
        catch (error) {
            console.error(error);
            return null;
        }
    }
    async writeData(data, field) {
        const key = mongoKey(field);
        await this.lock.acquire(key, async () => {
            await this.collection.updateOne({ key: key }, {
                $set: {
                    key: key,
                    data: this.serialize(data),
                    type: 'kv',
                },
            }, { upsert: true });
        });
    }
    async readData(field) {
        const key = mongoKey(field);
        try {
            const document = await this.collection.findOne({ key: key });
            if (document && 'data' in document) {
                return this.deserialize(document.data);
            }
        }
        catch (error) {
            console.error(error);
        }
        return this.readFromLegacy(field, key);
    }
    async removeData(field) {
        const key = mongoKey(field);
        try {
            await this.collection.deleteOne({ key: key });
        }
        catch (error) {
            console.error(error);
        }
    }
    isMyMainSession(id) {
        var _a, _b;
        const { user: meId } = esm_1.default.b.jidDecode((_b = (_a = this.creds) === null || _a === void 0 ? void 0 : _a.me) === null || _b === void 0 ? void 0 : _b.id);
        return id == `${meId}.0`;
    }
    methods() {
        const creds = this.creds;
        return {
            state: {
                creds: creds,
                keys: {
                    get: async (type, ids) => {
                        const data = {};
                        await Promise.all(ids.map(async (id) => {
                            if (type === 'session' && this.isMyMainSession(id)) {
                                return;
                            }
                            let value = await this.readData(`${type}-${id}`);
                            if (type === 'app-state-sync-key' && value) {
                                value =
                                    esm_1.default.b.WAProto.Message.AppStateSyncKeyData.fromObject(value);
                            }
                            data[id] = value;
                        }));
                        return data;
                    },
                    set: async (data) => {
                        const tasks = [];
                        for (const category of Object.keys(data)) {
                            for (const id of Object.keys(data[category])) {
                                const value = data[category][id];
                                const key = `${category}-${id}`;
                                const hasValue = !!value || (value === null || value === void 0 ? void 0 : value.length) === 0;
                                if (hasValue) {
                                    tasks.push(this.writeData(value, key));
                                }
                                else {
                                }
                            }
                        }
                        await Promise.all(tasks);
                    },
                },
            },
            saveCreds: () => {
                return this.writeData(this.creds, 'creds');
            },
            close: async () => {
                return;
            },
        };
    }
}
exports.NoWebMongoDbAuth = NoWebMongoDbAuth;
//# sourceMappingURL=NoWebMongoDbAuth.js.map