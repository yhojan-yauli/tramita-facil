"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlSessionConfigRepository = void 0;
const schemas_1 = require("../sql/schemas");
const PsqlKVRepository_1 = require("./PsqlKVRepository");
class SessionConfigInfo {
}
class PsqlSessionConfigRepository extends PsqlKVRepository_1.PsqlKVRepository {
    constructor(store) {
        super(store.knex);
    }
    get schema() {
        return schemas_1.SQLSessionConfigSchema;
    }
    get migrations() {
        return schemas_1.SQLSessionConfigMigrations;
    }
    saveConfig(sessionName, config) {
        return this.upsertOne({ id: sessionName, config: config });
    }
    async getConfig(sessionName) {
        var _a;
        const data = await this.getById(sessionName);
        return (_a = data === null || data === void 0 ? void 0 : data.config) !== null && _a !== void 0 ? _a : null;
    }
    async getConfigBySessions(sessionNames) {
        var _a;
        const result = new Map();
        const uniqueNames = Array.from(new Set(sessionNames));
        if (uniqueNames.length === 0) {
            return result;
        }
        const entities = await this.getEntitiesByIds(uniqueNames);
        for (const sessionName of uniqueNames) {
            const entity = entities.get(sessionName);
            result.set(sessionName, (_a = entity === null || entity === void 0 ? void 0 : entity.config) !== null && _a !== void 0 ? _a : null);
        }
        return result;
    }
    async exists(sessionName) {
        const data = await this.getById(sessionName);
        return data !== null;
    }
    async deleteConfig(sessionName) {
        return this.deleteById(sessionName);
    }
    async getAllConfigs() {
        const configs = await this.getAll();
        return configs.map((config) => config.id);
    }
    async validateSchema() {
    }
}
exports.PsqlSessionConfigRepository = PsqlSessionConfigRepository;
//# sourceMappingURL=PsqlSessionConfigRepository.js.map