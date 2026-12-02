"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sqlite3ApiKeyRepository = void 0;
const Sqlite3SchemaValidation_1 = require("../../engines/noweb/store/sqlite3/Sqlite3SchemaValidation");
const schemas_1 = require("../sql/schemas");
const Sqlite3KVRepository_1 = require("./Sqlite3KVRepository");
class Sqlite3ApiKeyRepository extends Sqlite3KVRepository_1.Sqlite3KVRepository {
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
        const knex = store.getWAHADatabase();
        super(knex);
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
        const validation = new Sqlite3SchemaValidation_1.Sqlite3SchemaValidation(this.schema, this.knex);
        await validation.validate();
    }
}
exports.Sqlite3ApiKeyRepository = Sqlite3ApiKeyRepository;
//# sourceMappingURL=Sqlite3ApiKeyRepository.js.map