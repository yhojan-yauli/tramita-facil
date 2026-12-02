"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apps_1 = require("../app_sdk/apps/apps");
const controller_1 = require("./controller");
const BrazilianPhoneNumbersAppService_1 = require("./services/BrazilianPhoneNumbersAppService");
const BrazilianPhoneNumbersAppModule = {
    name: apps_1.AppName.brazilianPhoneNumbers,
    openapi: {
        title: 'Phone Numbers: Brazil',
        description: 'Resolve Brazilian phone numbers (with and without 9 digit)',
    },
    definition: {
        plainkey: false,
        queue: false,
        migrations: true,
        restartOnChange: true,
        unique: true,
    },
    nestjs: {
        imports: [],
        controllers: [controller_1.BrazilianPhoneNumbersController],
        providers: [BrazilianPhoneNumbersAppService_1.BrazilianPhoneNumbersAppService],
    },
    Service: BrazilianPhoneNumbersAppService_1.BrazilianPhoneNumbersAppService,
};
exports.default = BrazilianPhoneNumbersAppModule;
//# sourceMappingURL=app.module.js.map