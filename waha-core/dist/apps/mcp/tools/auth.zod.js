"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthPasskeyConfirmInput = exports.AuthPasskeySubmitInput = exports.AuthPasskeyConfirmationInput = exports.AuthPasskeyChallengeInput = exports.AuthRequestCodeInput = exports.ScreenshotInput = exports.AuthQRInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const auth_dto_1 = require("../../../structures/auth.dto");
exports.AuthQRInput = zod_1.z.object({
    session: zod_1.z.string(),
});
exports.ScreenshotInput = zod_1.z.object({
    session: zod_1.z.string(),
});
exports.AuthRequestCodeInput = (0, DtoToZod_1.DtoToZod)(auth_dto_1.RequestCodeRequest).extend({
    session: zod_1.z.string(),
});
exports.AuthPasskeyChallengeInput = zod_1.z.object({
    session: zod_1.z.string(),
});
exports.AuthPasskeyConfirmationInput = zod_1.z.object({
    session: zod_1.z.string(),
});
exports.AuthPasskeySubmitInput = (0, DtoToZod_1.DtoToZod)(auth_dto_1.PasskeyAssertionRequest).extend({
    session: zod_1.z.string(),
});
exports.AuthPasskeyConfirmInput = zod_1.z.object({
    session: zod_1.z.string(),
});
//# sourceMappingURL=auth.zod.js.map