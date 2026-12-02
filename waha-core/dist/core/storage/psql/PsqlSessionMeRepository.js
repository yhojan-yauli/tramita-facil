"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlSessionMeRepository = void 0;
const schemas_1 = require("../sql/schemas");
const PsqlKVRepository_1 = require("./PsqlKVRepository");
class SessionMeInfo {
}
class PsqlSessionMeRepository extends PsqlKVRepository_1.PsqlKVRepository {
    constructor(store) {
        super(store.knex);
    }
    get schema() {
        return schemas_1.SQLMeSchema;
    }
    get migrations() {
        return schemas_1.SQLMeMigrations;
    }
    upsertMe(sessionName, me) {
        return this.upsertOne({ id: sessionName, me: me });
    }
    async getMe(sessionName) {
        const data = await this.getById(sessionName);
        return data === null || data === void 0 ? void 0 : data.me;
    }
    async getMeBySessions(sessionNames) {
        var _a;
        const result = new Map();
        const uniqueNames = Array.from(new Set(sessionNames));
        if (uniqueNames.length === 0) {
            return result;
        }
        const entities = await this.getEntitiesByIds(uniqueNames);
        for (const sessionName of uniqueNames) {
            const entity = entities.get(sessionName);
            result.set(sessionName, (_a = entity === null || entity === void 0 ? void 0 : entity.me) !== null && _a !== void 0 ? _a : null);
        }
        return result;
    }
    removeMe(sessionName) {
        return this.deleteById(sessionName);
    }
    async validateSchema() {
    }
}
exports.PsqlSessionMeRepository = PsqlSessionMeRepository;
//# sourceMappingURL=PsqlSessionMeRepository.js.map