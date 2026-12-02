"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StopInput = exports.EnvironmentInput = void 0;
const zod_1 = require("zod");
exports.EnvironmentInput = zod_1.z.object({
    all: zod_1.z
        .boolean()
        .optional()
        .describe('Include all environment variables, not just WAHA_* ones'),
});
exports.StopInput = zod_1.z.object({
    force: zod_1.z
        .boolean()
        .optional()
        .describe('Force-terminate immediately instead of graceful shutdown (SIGKILL vs SIGTERM)'),
});
//# sourceMappingURL=server.zod.js.map