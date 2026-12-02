"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlLabelsRepository = void 0;
const schemas_1 = require("../schemas");
const NOWEBPsqlKVRepository_1 = require("./NOWEBPsqlKVRepository");
class PsqlLabelsRepository extends NOWEBPsqlKVRepository_1.NOWEBPsqlKVRepository {
    get schema() {
        return schemas_1.NowebLabelsSchema;
    }
}
exports.PsqlLabelsRepository = PsqlLabelsRepository;
//# sourceMappingURL=PsqlLabelsRepository.js.map