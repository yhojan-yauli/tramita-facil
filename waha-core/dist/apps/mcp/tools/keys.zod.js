"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScopedKeyInput = void 0;
const zod_1 = require("zod");
const SessionField = zod_1.z.string().describe('Session name');
exports.ScopedKeyInput = zod_1.z.object({
    session: SessionField,
    scope: zod_1.z
        .enum(['media', 'control'])
        .describe('Scope of the key. ' +
        '"media" — download-only key for fetching media files of the session. ' +
        '"control" — control-only key to open QR code / screenshot in a browser.'),
});
//# sourceMappingURL=keys.zod.js.map