"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAppsApiTags = GetAppsApiTags;
const openapi_1 = require("../apps/openapi");
const AppRuntime_1 = require("../apps/AppRuntime");
const registry_1 = require("../apps/registry");
function GetAppsApiTags() {
    return (0, registry_1.GetApps)().map((app) => {
        const enabled = AppRuntime_1.AppRuntimeConfig.HasApp(app.name);
        const description = enabled
            ? app.openapi.description
            : `DISABLED - ${app.openapi.description}`;
        return {
            name: (0, openapi_1.AppApiTag)(app.openapi),
            description: description,
        };
    });
}
//# sourceMappingURL=tags.js.map