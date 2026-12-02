"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoApiKeyRepository = void 0;
class MongoApiKeyRepository {
    constructor(store) {
        this.collection = store.getMainDb().collection('api_key');
    }
    async init() {
        await this.collection.createIndex({ id: 1 }, { unique: true });
        await this.collection.createIndex({ key: 1 }, { unique: true });
        await this.collection.createIndex({ session: 1 });
    }
    async list() {
        const keys = await this.collection.find().toArray();
        return keys.map((key) => this.stripId(key));
    }
    async upsert(key) {
        await this.collection.replaceOne({ id: key.id }, key, { upsert: true });
        return key;
    }
    async getActiveByKey(key) {
        if (typeof key !== 'string') {
            return null;
        }
        const data = await this.collection.findOne({ key: key, isActive: true });
        return data ? this.stripId(data) : null;
    }
    async getById(id) {
        const data = await this.collection.findOne({ id: id });
        return data ? this.stripId(data) : null;
    }
    async getByKey(key) {
        if (typeof key !== 'string') {
            return null;
        }
        const data = await this.collection.findOne({ key: key });
        return data ? this.stripId(data) : null;
    }
    async deleteById(id) {
        await this.collection.deleteOne({ id: id });
    }
    async deleteBySession(session) {
        await this.collection.deleteMany({ session: session });
    }
    stripId(key) {
        if ('_id' in key) {
            delete key._id;
        }
        return key;
    }
}
exports.MongoApiKeyRepository = MongoApiKeyRepository;
//# sourceMappingURL=MongoApiKeyRepository.js.map