"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlKVRepository = void 0;
const SqlKVRepository_1 = require("../sql/SqlKVRepository");
const PsqlJsonQuery_1 = require("./PsqlJsonQuery");
class PsqlKVRepository extends SqlKVRepository_1.SqlKVRepository {
    constructor(knex) {
        super(knex);
        this.jsonQuery = new PsqlJsonQuery_1.PsqlJsonQuery();
    }
}
exports.PsqlKVRepository = PsqlKVRepository;
//# sourceMappingURL=PsqlKVRepository.js.map