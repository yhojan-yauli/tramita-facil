"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlApiKeyRepository = void 0;
const schemas_1 = require("../sql/schemas");
const PsqlKVRepository_1 = require("./PsqlKVRepository");
class PsqlApiKeyRepository extends PsqlKVRepository_1.PsqlKVRepository {
    get schema() {
        return schemas_1.SQLApiKeySchema;
    }
    get migrations() {
        return schemas_1.SQLApiKeyMigrations;
    }
    get metadata() {
        return new Map([
            ['key', (entity) => entity.key],
            ['isActive', (entity) => (entity.isActive ? 1 : 0)],
            ['session', (entity) => entity.session],
        ]);
    }
    constructor(store) {
        super(store.knex);
    }
    list() {
        return this.getAll();
    }
    async upsert(key) {
        await this.upsertOne(key);
        return key;
    }
    getActiveByKey(key) {
        return this.getBy({ key: key, isActive: 1 });
    }
    getById(id) {
        return super.getById(id);
    }
    getByKey(key) {
        return this.getBy({ key: key });
    }
    async deleteBySession(session) {
        await this.deleteBy({ session: session });
    }
    async validateSchema() {
    }
}
exports.PsqlApiKeyRepository = PsqlApiKeyRepository;
//# sourceMappingURL=PsqlApiKeyRepository.js.map