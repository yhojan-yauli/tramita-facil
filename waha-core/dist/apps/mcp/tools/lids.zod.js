"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneNumberInput = exports.LidInput = exports.LidsSessionInput = exports.LidsListInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const lids_dto_1 = require("../../../structures/lids.dto");
const SessionField = zod_1.z.string().describe('Session name');
exports.LidsListInput = (0, DtoToZod_1.DtoToZod)(lids_dto_1.LidsListQueryParams).extend({
    session: SessionField,
});
exports.LidsSessionInput = zod_1.z.object({ session: SessionField });
exports.LidInput = zod_1.z.object({
    session: SessionField,
    lid: zod_1.z.string().describe('LID (e.g. 1111111@lid)'),
});
exports.PhoneNumberInput = zod_1.z.object({
    session: SessionField,
    phoneNumber: zod_1.z
        .string()
        .describe('Phone number / chat ID (e.g. 3333333@c.us)'),
});
//# sourceMappingURL=lids.zod.js.map