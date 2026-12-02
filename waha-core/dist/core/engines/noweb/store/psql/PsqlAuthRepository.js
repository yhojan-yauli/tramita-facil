"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlNowebAuthRepository = void 0;
const schemas_1 = require("./schemas");
const PsqlKVRepository_1 = require("../../../../storage/psql/PsqlKVRepository");
const esm_1 = require("../../../../../vendor/esm");
class AuthData {
}
class PsqlNowebAuthRepository extends PsqlKVRepository_1.PsqlKVRepository {
    constructor(knex) {
        super(knex);
    }
    get schema() {
        return schemas_1.SqlAuthSchema;
    }
    get migrations() {
        return schemas_1.SqlAuthMigrations;
    }
    saveCreds(data) {
        return this.saveCategory('creds', '', data);
    }
    getCreds() {
        return this.getCategory('creds', '');
    }
    getDbId(category, id) {
        return id ? `${category}-${id}` : category;
    }
    async saveCategory(category, id, data) {
        const dbId = this.getDbId(category, id);
        await this.upsertOne({ id: dbId, data: data });
    }
    async getCategory(category, id) {
        const dbId = this.getDbId(category, id);
        const data = await this.getById(dbId);
        return data === null || data === void 0 ? void 0 : data.data;
    }
    stringify(data) {
        return JSON.stringify(data, esm_1.default.b.BufferJSON.replacer);
    }
    parse(row) {
        return JSON.parse(row.data, esm_1.default.b.BufferJSON.reviver);
    }
}
exports.PsqlNowebAuthRepository = PsqlNowebAuthRepository;
//# sourceMappingURL=PsqlAuthRepository.js.map