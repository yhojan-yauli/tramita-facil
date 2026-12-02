"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppEnv = void 0;
const helpers_1 = require("../../helpers");
const registry_1 = require("./apps/registry");
const IN_MEMORY_APPS = (0, registry_1.GetApps)()
    .filter((app) => !app.definition.queue)
    .map((app) => app.name);
function parseCommaSeparatedList(value) {
    if (!value) {
        return null;
    }
    return value.split(',').map((item) => item.trim());
}
function isMongoDB() {
    return !!process.env.WHATSAPP_SESSIONS_MONGO_URL;
}
function buildAppEnv() {
    const enabled = process.env.WAHA_APPS_ENABLED;
    const on = process.env.WAHA_APPS_ON;
    const off = process.env.WAHA_APPS_OFF;
    const isUserConfigured = enabled !== undefined || on !== undefined;
    if (!isUserConfigured && !isMongoDB()) {
        return {
            enabled: true,
            on: IN_MEMORY_APPS,
            off: parseCommaSeparatedList(off),
        };
    }
    return {
        enabled: (0, helpers_1.parseBool)(enabled),
        on: parseCommaSeparatedList(on),
        off: parseCommaSeparatedList(off),
    };
}
exports.AppEnv = buildAppEnv();
//# sourceMappingURL=env.js.map