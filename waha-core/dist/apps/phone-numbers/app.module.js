"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apps_1 = require("../app_sdk/apps/apps");
const phone_numbers_controller_1 = require("./api/phone-numbers.controller");
const PhoneNumbersAppService_1 = require("./services/PhoneNumbersAppService");
const PhoneNumbersAppModule = {
    name: apps_1.AppName.phoneNumbers,
    openapi: {
        title: 'Phone Numbers',
        description: 'Resolve phone numbers matching the configured rules to the chat id WhatsApp knows before sending',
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
        controllers: [phone_numbers_controller_1.PhoneNumbersController],
        providers: [PhoneNumbersAppService_1.PhoneNumbersAppService],
    },
    Service: PhoneNumbersAppService_1.PhoneNumbersAppService,
};
exports.default = PhoneNumbersAppModule;
//# sourceMappingURL=app.module.js.map