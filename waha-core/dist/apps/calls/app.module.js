"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apps_1 = require("../app_sdk/apps/apps");
const CallsAppService_1 = require("./services/CallsAppService");
const CallsAppModule = {
    name: apps_1.AppName.calls,
    openapi: {
        title: 'Calls',
        description: 'Handle incoming calls - reject, message back',
    },
    definition: {
        plainkey: false,
        queue: false,
        migrations: false,
        restartOnChange: true,
        unique: true,
    },
    nestjs: {
        imports: [],
        controllers: [],
        providers: [CallsAppService_1.CallsAppService],
    },
    Service: CallsAppService_1.CallsAppService,
};
exports.default = CallsAppModule;
//# sourceMappingURL=app.module.js.map