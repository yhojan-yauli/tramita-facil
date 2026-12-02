"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlGroupRepository = void 0;
const schemas_1 = require("../schemas");
const Paginator_1 = require("../../../../../utils/Paginator");
const NOWEBPsqlKVRepository_1 = require("./NOWEBPsqlKVRepository");
class Paginator extends Paginator_1.KnexPaginator {
    constructor() {
        super(...arguments);
        this.indexes = ['id'];
    }
}
class PsqlGroupRepository extends NOWEBPsqlKVRepository_1.NOWEBPsqlKVRepository {
    constructor() {
        super(...arguments);
        this.Paginator = Paginator;
    }
    get schema() {
        return schemas_1.NowebGroupsSchema;
    }
}
exports.PsqlGroupRepository = PsqlGroupRepository;
//# sourceMappingURL=PsqlGroupRepository.js.map