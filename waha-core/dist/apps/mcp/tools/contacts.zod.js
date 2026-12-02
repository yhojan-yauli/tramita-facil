"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactUpsertInput = exports.ContactRequestInput = exports.ContactProfilePictureInput = exports.ContactCheckExistsInput = exports.ContactGetInput = exports.ContactsGetAllInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const contacts_dto_1 = require("../../../structures/contacts.dto");
const chatting_dto_1 = require("../../../structures/chatting.dto");
const SessionField = zod_1.z.string().describe('Session name');
const ContactIdField = zod_1.z.string().describe('Contact ID (e.g. 11111@c.us)');
exports.ContactsGetAllInput = (0, DtoToZod_1.DtoToZod)(contacts_dto_1.ContactsPaginationParams).extend({
    session: SessionField,
});
exports.ContactGetInput = zod_1.z.object({
    session: SessionField,
    id: ContactIdField,
});
exports.ContactCheckExistsInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.CheckNumberStatusQuery);
exports.ContactProfilePictureInput = (0, DtoToZod_1.DtoToZod)(contacts_dto_1.ContactProfilePictureQuery);
exports.ContactRequestInput = (0, DtoToZod_1.DtoToZod)(contacts_dto_1.ContactRequest);
exports.ContactUpsertInput = (0, DtoToZod_1.DtoToZod)(contacts_dto_1.ContactUpdateBody).extend({
    session: SessionField,
    chatId: ContactIdField,
});
//# sourceMappingURL=contacts.zod.js.map