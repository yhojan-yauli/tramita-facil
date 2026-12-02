"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoGroupMemberTagsRepository = void 0;
const MongoRepository_1 = require("./MongoRepository");
class MongoGroupMemberTagsRepository extends MongoRepository_1.MongoRepository {
    getAllByGroup(groupId) {
        return this.getAllBy({ groupId: groupId });
    }
    deleteByGroup(groupId) {
        return this.deleteBy({ groupId: groupId });
    }
}
exports.MongoGroupMemberTagsRepository = MongoGroupMemberTagsRepository;
//# sourceMappingURL=MongoGroupMemberTagsRepository.js.map