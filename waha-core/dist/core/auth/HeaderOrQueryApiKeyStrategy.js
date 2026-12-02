"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HeaderOrQueryApiKeyStrategy = void 0;
const passport_strategy_1 = require("passport-strategy");
class HeaderOrQueryApiKeyStrategy extends passport_strategy_1.Strategy {
    constructor(passReqToCallback, verify) {
        super();
        this.name = 'headerapikey';
        this.passReqToCallback = passReqToCallback;
        this.verify = verify;
    }
    authenticate(req) {
        const headerKey = req.headers['x-api-key'];
        const queryKey = req.query['x-api-key'];
        const apiKey = headerKey !== null && headerKey !== void 0 ? headerKey : queryKey;
        if (typeof apiKey !== 'string' || !apiKey) {
            return this.fail({ message: 'Missing API Key' }, null);
        }
        const verified = (err, user, info) => {
            if (err) {
                return this.error(err);
            }
            if (!user) {
                return this.fail(info, null);
            }
            this.success(user, info);
        };
        if (this.passReqToCallback) {
            this.verify(apiKey, verified, req);
        }
        else {
            this.verify(apiKey, verified);
        }
    }
}
exports.HeaderOrQueryApiKeyStrategy = HeaderOrQueryApiKeyStrategy;
//# sourceMappingURL=HeaderOrQueryApiKeyStrategy.js.map