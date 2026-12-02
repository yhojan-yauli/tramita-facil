"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.APIInput = void 0;
const zod_1 = require("zod");
exports.APIInput = zod_1.z.object({
    path: zod_1.z
        .string()
        .describe('API path to call, e.g: /api/sessions&query=here, include query in path, no host and protocol required.'),
    method: zod_1.z
        .enum(['GET', 'POST', 'DELETE', 'PATCH'])
        .describe('API method to call'),
    body: zod_1.z.any().optional().describe('Body if required by openapi spec'),
});
//# sourceMappingURL=api.zod.js.map