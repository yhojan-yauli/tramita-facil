"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoSessionAuthRepository = void 0;
class MongoSessionAuthRepository {
    constructor(store) {
        this.store = store;
    }
    async init(sessionName) {
        return;
    }
    async clean(sessionName) {
        const db = this.store.getSessionDb(sessionName);
        await db.dropDatabase();
    }
}
exports.MongoSessionAuthRepository = MongoSessionAuthRepository;
//# sourceMappingURL=MongoSessionAuthRepository.js.map