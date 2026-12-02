"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoSessionConfigRepository = void 0;
const sessions_dto_1 = require("../../../structures/sessions.dto");
const ISessionConfigRepository_1 = require("../../../core/storage/ISessionConfigRepository");
class SessionConfigWithName extends sessions_dto_1.SessionConfig {
}
class MongoSessionConfigRepository extends ISessionConfigRepository_1.ISessionConfigRepository {
    constructor(store) {
        super();
        this.collection = store.getMainDb().collection('sessions');
    }
    async exists(sessionName) {
        return !!(await this.collection.findOne({ name: sessionName }));
    }
    async saveConfig(sessionName, config) {
        await this.collection.replaceOne({ name: sessionName }, Object.assign(Object.assign({}, config), { name: sessionName }), { upsert: true });
    }
    async getConfig(sessionName) {
        const result = await this.collection.findOne({
            name: sessionName,
        });
        if (!result) {
            return null;
        }
        delete result._id;
        delete result.name;
        return result;
    }
    async getConfigBySessions(sessionNames) {
        const result = new Map();
        const uniqueNames = Array.from(new Set(sessionNames));
        if (uniqueNames.length === 0) {
            return result;
        }
        for (const sessionName of uniqueNames) {
            result.set(sessionName, null);
        }
        const docs = await this.collection
            .find({ name: { $in: uniqueNames } })
            .toArray();
        for (const doc of docs) {
            const { _id, name } = doc, config = __rest(doc, ["_id", "name"]);
            result.set(name, config !== null && config !== void 0 ? config : null);
        }
        return result;
    }
    async deleteConfig(sessionName) {
        await this.collection.deleteOne({ name: sessionName });
    }
    async getAllWithName() {
        return await this.collection.find().toArray();
    }
    async getAllConfigs() {
        const sessions = await this.getAllWithName();
        return sessions.map((session) => session.name);
    }
    async init() {
        return;
    }
}
exports.MongoSessionConfigRepository = MongoSessionConfigRepository;
//# sourceMappingURL=MongoSessionConfigRepository.js.map