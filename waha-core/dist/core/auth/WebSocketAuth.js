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
exports.WebSocketAuth = void 0;
const common_1 = require("@nestjs/common");
const url_1 = require("url");
const apiKey_strategy_1 = require("./apiKey.strategy");
let WebSocketAuth = class WebSocketAuth {
    constructor(strategy) {
        this.strategy = strategy;
    }
    async validateRequest(request) {
        const apikey = this.getKeyFromQueryParams('x-api-key', request);
        return await this.strategy.user(apikey);
    }
    getKeyFromQueryParams(name, request) {
        name = name.toLowerCase();
        const query = new url_1.URL(request.url || '', 'http://localhost').searchParams;
        const matches = [];
        for (const [key, value] of query.entries()) {
            if (key.toLowerCase() === name) {
                matches.push(value);
            }
        }
        if (matches.length === 0) {
            return undefined;
        }
        return matches[0];
    }
};
exports.WebSocketAuth = WebSocketAuth;
exports.WebSocketAuth = WebSocketAuth = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [apiKey_strategy_1.ApiKeyStrategy])
], WebSocketAuth);
//# sourceMappingURL=WebSocketAuth.js.map