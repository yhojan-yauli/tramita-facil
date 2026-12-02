"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetChatLabelsInput = exports.LabelChatInput = exports.LabelUpdateInput = exports.LabelBodyInput = exports.LabelIdInput = exports.LabelsSessionInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const labels_dto_1 = require("../../../structures/labels.dto");
const SessionField = zod_1.z.string().describe('Session name');
const LabelIdField = zod_1.z.string().describe('Label ID');
const ChatIdField = zod_1.z.string().describe('Chat ID (e.g. 11111@c.us)');
exports.LabelsSessionInput = zod_1.z.object({ session: SessionField });
exports.LabelIdInput = zod_1.z.object({
    session: SessionField,
    labelId: LabelIdField,
});
exports.LabelBodyInput = (0, DtoToZod_1.DtoToZod)(labels_dto_1.LabelBody).extend({
    session: SessionField,
});
exports.LabelUpdateInput = (0, DtoToZod_1.DtoToZod)(labels_dto_1.LabelBody).extend({
    session: SessionField,
    labelId: LabelIdField,
});
exports.LabelChatInput = zod_1.z.object({
    session: SessionField,
    chatId: ChatIdField,
});
exports.SetChatLabelsInput = (0, DtoToZod_1.DtoToZod)(labels_dto_1.SetLabelsRequest).extend({
    session: SessionField,
    chatId: ChatIdField,
});
//# sourceMappingURL=labels.zod.js.map