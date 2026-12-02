"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apps_1 = require("../app_sdk/apps/apps");
const controller_1 = require("./controller");
const ArgentinePhoneNumbersAppService_1 = require("./services/ArgentinePhoneNumbersAppService");
const ArgentinePhoneNumbersAppModule = {
    name: apps_1.AppName.argentinePhoneNumbers,
    openapi: {
        title: 'Phone Numbers: Argentina',
        description: 'Resolve Argentine phone numbers (with and without the mobile 9)',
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
        controllers: [controller_1.ArgentinePhoneNumbersController],
        providers: [ArgentinePhoneNumbersAppService_1.ArgentinePhoneNumbersAppService],
    },
    Service: ArgentinePhoneNumbersAppService_1.ArgentinePhoneNumbersAppService,
};
exports.default = ArgentinePhoneNumbersAppModule;
//# sourceMappingURL=app.module.js.map