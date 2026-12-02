"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiKeyStrategy = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const auth_1 = require("./auth");
const HeaderOrQueryApiKeyStrategy_1 = require("./HeaderOrQueryApiKeyStrategy");
const ApiKeyAuthService_1 = require("./ApiKeyAuthService");
function AdminUser() {
    return {
        isAdmin: true,
        session: null,
    };
}
let ApiKeyStrategy = class ApiKeyStrategy extends (0, passport_1.PassportStrategy)(HeaderOrQueryApiKeyStrategy_1.HeaderOrQueryApiKeyStrategy) {
    constructor(auth, apiKeyService) {
        super(true, (apikey, done) => {
            return this.validate(apikey, done);
        });
        this.auth = auth;
        this.apiKeyService = apiKeyService;
    }
    validate(apikey, done) {
        this.user(apikey)
            .then((user) => done(null, user))
            .catch((err) => done(err, null));
    }
    async user(apikey) {
        if (this.auth.isValid(apikey)) {
            return AdminUser();
        }
        return this.apiKeyService.get(apikey);
    }
};
exports.ApiKeyStrategy = ApiKeyStrategy;
exports.ApiKeyStrategy = ApiKeyStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [auth_1.IApiKeyAuth,
        ApiKeyAuthService_1.ApiKeyAuthService])
], ApiKeyStrategy);
//# sourceMappingURL=apiKey.strategy.js.map