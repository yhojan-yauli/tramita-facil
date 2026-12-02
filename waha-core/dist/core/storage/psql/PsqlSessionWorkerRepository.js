"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlSessionWorkerRepository = void 0;
const schemas_1 = require("../sql/schemas");
const PsqlKVRepository_1 = require("./PsqlKVRepository");
class PsqlSessionWorkerRepository extends PsqlKVRepository_1.PsqlKVRepository {
    get schema() {
        return schemas_1.SQLSessionWorkerSchema;
    }
    get migrations() {
        return schemas_1.SQLSessionWorkerMigrations;
    }
    constructor(store) {
        super(store.knex);
    }
    assign(session, worker) {
        return this.upsertOne({ id: session, worker: worker });
    }
    unassign(session, worker) {
        return this.deleteBy({ id: session, worker: worker });
    }
    remove(session) {
        return this.deleteById(session);
    }
    async getSessionsByWorker(worker) {
        const data = await this.getAllBy({ worker: worker });
        return data.map((d) => d.id);
    }
    async validateSchema() {
    }
}
exports.PsqlSessionWorkerRepository = PsqlSessionWorkerRepository;
//# sourceMappingURL=PsqlSessionWorkerRepository.js.map