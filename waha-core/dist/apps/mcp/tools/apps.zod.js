"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppPurgeInput = void 0;
const apps_1 = require("../../app_sdk/apps/apps");
const zod_1 = require("zod");
exports.AppPurgeInput = zod_1.z.object({
    app: zod_1.z.nativeEnum(apps_1.AppName).describe('App name'),
    session: zod_1.z.string().describe('Session name'),
});
//# sourceMappingURL=apps.zod.js.map