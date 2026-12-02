"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apps_1 = require("../app_sdk/apps/apps");
const controller_1 = require("./controller");
const MexicanPhoneNumbersAppService_1 = require("./services/MexicanPhoneNumbersAppService");
const MexicanPhoneNumbersAppModule = {
    name: apps_1.AppName.mexicanPhoneNumbers,
    openapi: {
        title: 'Phone Numbers: Mexico',
        description: 'Resolve Mexican phone numbers (with and without the 1 after the country code)',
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
        controllers: [controller_1.MexicanPhoneNumbersController],
        providers: [MexicanPhoneNumbersAppService_1.MexicanPhoneNumbersAppService],
    },
    Service: MexicanPhoneNumbersAppService_1.MexicanPhoneNumbersAppService,
};
exports.default = MexicanPhoneNumbersAppModule;
//# sourceMappingURL=app.module.js.map