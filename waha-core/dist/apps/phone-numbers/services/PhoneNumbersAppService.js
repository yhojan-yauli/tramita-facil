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
exports.PhoneNumbersAppService = void 0;
exports.RulesFromConfig = RulesFromConfig;
const common_1 = require("@nestjs/common");
const UniqueAppResolver_1 = require("../../app_sdk/services/UniqueAppResolver");
const RegexpPhoneNumberRule_1 = require("../rules/RegexpPhoneNumberRule");
const PhoneNumbersAppServiceBase_1 = require("./PhoneNumbersAppServiceBase");
function RulesFromConfig(rules) {
    if (!rules || rules.length === 0) {
        return [new RegexpPhoneNumberRule_1.RegexpPhoneNumberRule('.*')];
    }
    return rules.map((rule) => { var _a; return new RegexpPhoneNumberRule_1.RegexpPhoneNumberRule(rule.regexp, (_a = rule.replace) !== null && _a !== void 0 ? _a : null); });
}
let PhoneNumbersAppService = class PhoneNumbersAppService extends PhoneNumbersAppServiceBase_1.PhoneNumbersAppServiceBase {
    constructor(resolver) {
        super(resolver);
    }
    validate(app) {
        var _a, _b;
        for (const rule of (_b = (_a = app.config) === null || _a === void 0 ? void 0 : _a.rules) !== null && _b !== void 0 ? _b : []) {
            try {
                new RegExp(rule.regexp);
            }
            catch (error) {
                throw new common_1.UnprocessableEntityException(`Invalid rule regexp '${rule.regexp}': ${error}`);
            }
        }
    }
    rules(config) {
        return RulesFromConfig(config.rules);
    }
};
exports.PhoneNumbersAppService = PhoneNumbersAppService;
exports.PhoneNumbersAppService = PhoneNumbersAppService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UniqueAppResolver_1.UniqueAppResolver])
], PhoneNumbersAppService);
//# sourceMappingURL=PhoneNumbersAppService.js.map