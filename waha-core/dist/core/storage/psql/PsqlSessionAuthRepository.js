"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlSessionAuthRepository = void 0;
class PsqlSessionAuthRepository {
    constructor(store) {
        this.store = store;
    }
    async init(sessionName) {
        await this.store.init(sessionName);
    }
    async clean(sessionName) {
        await this.store.removeDbForSession(sessionName);
    }
}
exports.PsqlSessionAuthRepository = PsqlSessionAuthRepository;
//# sourceMappingURL=PsqlSessionAuthRepository.js.map