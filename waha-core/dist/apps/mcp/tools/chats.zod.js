"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatsOverviewBodyInput = exports.EditMessageInput = exports.DeleteMessageInput = exports.UnpinMessageInput = exports.PinMessageInput = exports.ChatMessageInput = exports.ReadChatMessagesInput = exports.ChatMessagesInput = exports.ChatPictureInput = exports.ChatInput = exports.ChatsOverviewInput = exports.ChatsListInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const chats_dto_1 = require("../../../structures/chats.dto");
const SessionField = zod_1.z.string().describe('Session name');
const ChatIdField = zod_1.z.string().describe('Chat ID (e.g. 11111@c.us)');
const MessageIdField = zod_1.z.string().describe('Message ID');
exports.ChatsListInput = (0, DtoToZod_1.DtoToZod)(chats_dto_1.GetChatsParams).extend({
    session: SessionField,
});
exports.ChatsOverviewInput = (0, DtoToZod_1.DtoToZod)(chats_dto_1.GetChatsOverviewParams)
    .merge((0, DtoToZod_1.DtoToZod)(chats_dto_1.OverviewFilter))
    .extend({ session: SessionField });
exports.ChatInput = zod_1.z.object({
    session: SessionField,
    chatId: ChatIdField,
});
exports.ChatPictureInput = (0, DtoToZod_1.DtoToZod)(chats_dto_1.ChatPictureQuery).extend({
    session: SessionField,
    chatId: ChatIdField,
});
exports.ChatMessagesInput = (0, DtoToZod_1.DtoToZod)(chats_dto_1.GetChatMessagesQuery)
    .merge((0, DtoToZod_1.DtoToZod)(chats_dto_1.GetChatMessagesFilter))
    .extend({
    session: SessionField,
    chatId: zod_1.z.string().describe('Chat ID'),
    _data: zod_1.z
        .boolean()
        .optional()
        .default(false)
        .describe('Include raw _data field in messages. When false (default), _data is stripped from each message and from replyTo.'),
});
exports.ReadChatMessagesInput = (0, DtoToZod_1.DtoToZod)(chats_dto_1.ReadChatMessagesQuery).extend({
    session: SessionField,
    chatId: ChatIdField,
});
exports.ChatMessageInput = (0, DtoToZod_1.DtoToZod)(chats_dto_1.GetChatMessageQuery).extend({
    session: SessionField,
    chatId: ChatIdField,
    messageId: MessageIdField,
});
exports.PinMessageInput = (0, DtoToZod_1.DtoToZod)(chats_dto_1.PinMessageRequest).extend({
    session: SessionField,
    chatId: ChatIdField,
    messageId: MessageIdField,
});
exports.UnpinMessageInput = zod_1.z.object({
    session: SessionField,
    chatId: ChatIdField,
    messageId: MessageIdField,
});
exports.DeleteMessageInput = zod_1.z.object({
    session: SessionField,
    chatId: ChatIdField,
    messageId: MessageIdField,
});
exports.EditMessageInput = zod_1.z.object({
    session: SessionField,
    chatId: ChatIdField,
    messageId: MessageIdField,
    text: zod_1.z.string().describe('New text'),
    linkPreview: zod_1.z.boolean().optional().default(true),
});
exports.ChatsOverviewBodyInput = zod_1.z.object({
    session: SessionField,
    pagination: (0, DtoToZod_1.DtoToZod)(chats_dto_1.GetChatsOverviewParams),
    filter: (0, DtoToZod_1.DtoToZod)(chats_dto_1.OverviewFilter),
});
//# sourceMappingURL=chats.zod.js.map