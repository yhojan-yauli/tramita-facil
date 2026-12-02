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
exports.BrazilianPhoneNumbersAppService = void 0;
const common_1 = require("@nestjs/common");
const UniqueAppResolver_1 = require("../../app_sdk/services/UniqueAppResolver");
const BrazilianPhoneNumberRule_1 = require("../rules/BrazilianPhoneNumberRule");
const BrazilianPhoneNumbersCacheRepository_1 = require("../storage/BrazilianPhoneNumbersCacheRepository");
const PhoneNumbersAppServiceBase_1 = require("../../phone-numbers/services/PhoneNumbersAppServiceBase");
let BrazilianPhoneNumbersAppService = class BrazilianPhoneNumbersAppService extends PhoneNumbersAppServiceBase_1.PhoneNumbersAppServiceBase {
    constructor(resolver) {
        super(resolver);
        this.Repository = BrazilianPhoneNumbersCacheRepository_1.BrazilianPhoneNumbersCacheRepository;
    }
    rules(config) {
        void config;
        return [new BrazilianPhoneNumberRule_1.BrazilianPhoneNumberRule()];
    }
};
exports.BrazilianPhoneNumbersAppService = BrazilianPhoneNumbersAppService;
exports.BrazilianPhoneNumbersAppService = BrazilianPhoneNumbersAppService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UniqueAppResolver_1.UniqueAppResolver])
], BrazilianPhoneNumbersAppService);
//# sourceMappingURL=BrazilianPhoneNumbersAppService.js.map