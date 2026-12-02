"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoStoreHealthIndicator = void 0;
const terminus_1 = require("@nestjs/terminus");
const promiseTimeout_1 = require("../../utils/promiseTimeout");
class MongoStoreHealthIndicator extends terminus_1.HealthIndicator {
    constructor() {
        super();
    }
    async ping(mongoStore) {
        await mongoStore.command({ ismaster: 1 });
    }
    async check(key, mongo, options) {
        try {
            await (0, promiseTimeout_1.promiseTimeout)(options.timeout, this.ping(mongo));
            return super.getStatus(key, true, { message: 'Up and running' });
        }
        catch (e) {
            const result = super.getStatus(key, false, { error: 'Timeout' });
            throw new terminus_1.HealthCheckError('Timeout happened', result);
        }
    }
}
exports.MongoStoreHealthIndicator = MongoStoreHealthIndicator;
//# sourceMappingURL=MongoStoreHealthIndicator.js.map