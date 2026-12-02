"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoChatRepository = void 0;
const MongoRepository_1 = require("./MongoRepository");
class MongoChatRepository extends MongoRepository_1.MongoRepository {
    async getAllWithMessages(pagination, broadcast, filter, merge) {
        const mongoFilter = { conversationTimestamp: { $ne: NaN } };
        const conditions = [];
        if (!broadcast) {
            conditions.push({ id: { $not: { $regex: /@broadcast|@newsletter/ } } });
        }
        if ((filter === null || filter === void 0 ? void 0 : filter.ids) && filter.ids.length > 0) {
            conditions.push({ id: { $in: filter.ids } });
        }
        if (conditions.length != 0) {
            mongoFilter.$and = conditions;
        }
        let query = this.collection.find(mongoFilter);
        query = this.pagination(query, pagination);
        const rows = await query.toArray();
        return rows.map(MongoRepository_1.MongoRepository.revive);
    }
}
exports.MongoChatRepository = MongoChatRepository;
//# sourceMappingURL=MongoChatRepository.js.map