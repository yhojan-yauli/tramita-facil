"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresenceChatInput = exports.PresenceSetInput = exports.PresenceSessionInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const presence_dto_1 = require("../../../structures/presence.dto");
const SessionField = zod_1.z.string().describe('Session name');
const ChatIdField = zod_1.z.string().describe('Chat ID (e.g. 11111@c.us)');
exports.PresenceSessionInput = zod_1.z.object({ session: SessionField });
exports.PresenceSetInput = (0, DtoToZod_1.DtoToZod)(presence_dto_1.WAHASessionPresence).extend({
    session: SessionField,
});
exports.PresenceChatInput = zod_1.z.object({
    session: SessionField,
    chatId: ChatIdField,
});
//# sourceMappingURL=presence.zod.js.map