"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionLogoutInput = exports.SessionUpdateInput = exports.SessionCreateInput = exports.SessionListInput = exports.SessionNameInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const sessions_dto_1 = require("../../../structures/sessions.dto");
exports.SessionNameInput = zod_1.z.object({
    session: zod_1.z.string().describe('Session name'),
});
exports.SessionListInput = (0, DtoToZod_1.DtoToZod)(sessions_dto_1.ListSessionsQuery);
exports.SessionCreateInput = (0, DtoToZod_1.DtoToZod)(sessions_dto_1.SessionCreateRequest);
exports.SessionUpdateInput = (0, DtoToZod_1.DtoToZod)(sessions_dto_1.SessionUpdateRequest).extend({
    session: zod_1.z.string().describe('Session name'),
});
exports.SessionLogoutInput = (0, DtoToZod_1.DtoToZod)(sessions_dto_1.SessionLogoutRequest).extend({
    session: zod_1.z.string().describe('Session name'),
});
//# sourceMappingURL=sessions.zod.js.map