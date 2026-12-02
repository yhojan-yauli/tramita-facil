"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilePictureInput = exports.ProfileStatusInput = exports.ProfileNameInput = exports.ProfileSessionInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const profile_dto_1 = require("../../../structures/profile.dto");
const SessionField = zod_1.z.string().describe('Session name');
exports.ProfileSessionInput = zod_1.z.object({ session: SessionField });
exports.ProfileNameInput = (0, DtoToZod_1.DtoToZod)(profile_dto_1.ProfileNameRequest).extend({
    session: SessionField,
});
exports.ProfileStatusInput = (0, DtoToZod_1.DtoToZod)(profile_dto_1.ProfileStatusRequest).extend({
    session: SessionField,
});
exports.ProfilePictureInput = (0, DtoToZod_1.DtoToZod)(profile_dto_1.ProfilePictureRequest).extend({
    session: SessionField,
});
//# sourceMappingURL=profile.zod.js.map