"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetApps = GetApps;
exports.GetApp = GetApp;
const app_module_1 = require("../../argentine-phone-numbers/app.module");
const swagger_1 = require("@nestjs/swagger");
const app_module_2 = require("../../brazilian-phone-numbers/app.module");
const openapi_1 = require("./openapi");
const app_module_3 = require("../../calls/app.module");
const app_module_4 = require("../../chatwoot/app.module");
const app_module_5 = require("../../mcp/app.module");
const app_module_6 = require("../../mexican-phone-numbers/app.module");
const app_module_7 = require("../../phone-numbers/app.module");
const APPS = [
    app_module_1.default,
    app_module_2.default,
    app_module_3.default,
    app_module_4.default,
    app_module_5.default,
    app_module_6.default,
    app_module_7.default,
];
for (const app of APPS) {
    for (const controller of app.nestjs.controllers) {
        (0, swagger_1.ApiTags)((0, openapi_1.AppApiTag)(app.openapi))(controller);
    }
}
function GetApps() {
    return APPS;
}
function GetApp(name) {
    return APPS.find((app) => app.name === name);
}
//# sourceMappingURL=registry.js.map