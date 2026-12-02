"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteStatusInput = exports.VideoStatusInput = exports.VoiceStatusInput = exports.ImageStatusInput = exports.TextStatusInput = exports.StatusSessionInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const status_dto_1 = require("../../../structures/status.dto");
const SessionField = zod_1.z.string().describe('Session name');
exports.StatusSessionInput = zod_1.z.object({ session: SessionField });
exports.TextStatusInput = (0, DtoToZod_1.DtoToZod)(status_dto_1.TextStatus).extend({
    session: SessionField,
});
exports.ImageStatusInput = (0, DtoToZod_1.DtoToZod)(status_dto_1.ImageStatus).extend({
    session: SessionField,
});
exports.VoiceStatusInput = (0, DtoToZod_1.DtoToZod)(status_dto_1.VoiceStatus).extend({
    session: SessionField,
});
exports.VideoStatusInput = (0, DtoToZod_1.DtoToZod)(status_dto_1.VideoStatus).extend({
    session: SessionField,
});
exports.DeleteStatusInput = (0, DtoToZod_1.DtoToZod)(status_dto_1.DeleteStatusRequest).extend({
    session: SessionField,
});
//# sourceMappingURL=status.zod.js.map