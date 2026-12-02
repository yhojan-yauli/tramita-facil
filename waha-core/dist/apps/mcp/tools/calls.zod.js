"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RejectCallInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const calls_dto_1 = require("../../../structures/calls.dto");
exports.RejectCallInput = (0, DtoToZod_1.DtoToZod)(calls_dto_1.RejectCallRequest).extend({
    session: zod_1.z.string().describe('Session name'),
});
//# sourceMappingURL=calls.zod.js.map