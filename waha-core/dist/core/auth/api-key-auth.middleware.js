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
exports.ApiKeyAuthMiddleware = void 0;
const common_1 = require("@nestjs/common");
const auth_1 = require("./auth");
const passport = require("passport");
let ApiKeyAuthMiddleware = class ApiKeyAuthMiddleware {
    constructor(auth) {
        this.auth = auth;
    }
    use(req, res, next) {
        if (this.auth instanceof auth_1.NoAuth) {
            delete req.query['x-api-key'];
            next();
            return;
        }
        passport.authenticate('headerapikey', { session: false }, (err, user) => {
            if (err) {
                const exception = err instanceof common_1.UnauthorizedException
                    ? err
                    : new common_1.UnauthorizedException();
                res.status(exception.getStatus()).json(exception.getResponse());
                return;
            }
            if (!user) {
                const exception = new common_1.UnauthorizedException();
                res.status(exception.getStatus()).json(exception.getResponse());
                return;
            }
            req.user = user;
            delete req.query['x-api-key'];
            next();
        })(req, res, next);
    }
};
exports.ApiKeyAuthMiddleware = ApiKeyAuthMiddleware;
exports.ApiKeyAuthMiddleware = ApiKeyAuthMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [auth_1.IApiKeyAuth])
], ApiKeyAuthMiddleware);
//# sourceMappingURL=api-key-auth.middleware.js.map