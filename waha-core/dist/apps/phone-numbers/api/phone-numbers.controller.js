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
exports.PhoneNumbersController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const apps_1 = require("../../app_sdk/apps/apps");
const UniqueAppResolver_1 = require("../../app_sdk/services/UniqueAppResolver");
const PhoneNumbersCacheController_1 = require("./PhoneNumbersCacheController");
const PhoneNumbersAppService_1 = require("../services/PhoneNumbersAppService");
const manager_abc_1 = require("../../../core/abc/manager.abc");
const policies_guard_1 = require("../../../core/auth/policies.guard");
let PhoneNumbersController = class PhoneNumbersController extends PhoneNumbersCacheController_1.PhoneNumbersCacheController {
    constructor(manager, resolver, appService) {
        super(manager, resolver, appService, apps_1.AppName.phoneNumbers);
    }
};
exports.PhoneNumbersController = PhoneNumbersController;
exports.PhoneNumbersController = PhoneNumbersController = __decorate([
    (0, swagger_1.ApiSecurity)('api_key'),
    (0, common_1.Controller)('api/apps/phone-numbers/:session'),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    __metadata("design:paramtypes", [manager_abc_1.SessionManager,
        UniqueAppResolver_1.UniqueAppResolver,
        PhoneNumbersAppService_1.PhoneNumbersAppService])
], PhoneNumbersController);
//# sourceMappingURL=phone-numbers.controller.js.map