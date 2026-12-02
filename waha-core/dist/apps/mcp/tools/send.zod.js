"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendEventInput = exports.NewMessageIdInput = exports.SetStarInput = exports.SetReactionInput = exports.TypingInput = exports.ForwardMessageInput = exports.SendButtonsReplyInput = exports.SendContactVcardInput = exports.SendLocationInput = exports.SendPollVoteInput = exports.SendPollInput = exports.SendSeenInput = exports.SendListInput = exports.SendButtonsInput = exports.SendLinkCustomPreviewInput = exports.SendStickerInput = exports.SendVideoInput = exports.SendVoiceInput = exports.SendFileInput = exports.SendImageInput = exports.SendTextInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const chatting_dto_1 = require("../../../structures/chatting.dto");
const chatting_buttons_dto_1 = require("../../../structures/chatting.buttons.dto");
const chatting_list_dto_1 = require("../../../structures/chatting.list.dto");
const events_dto_1 = require("../../../structures/events.dto");
exports.SendTextInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageTextRequest);
exports.SendImageInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageImageRequest);
exports.SendFileInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageFileRequest);
exports.SendVoiceInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageVoiceRequest);
exports.SendVideoInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageVideoRequest);
exports.SendStickerInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageStickerRequest);
exports.SendLinkCustomPreviewInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageLinkCustomPreviewRequest);
exports.SendButtonsInput = (0, DtoToZod_1.DtoToZod)(chatting_buttons_dto_1.SendButtonsRequest);
exports.SendListInput = (0, DtoToZod_1.DtoToZod)(chatting_list_dto_1.SendListRequest);
exports.SendSeenInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.SendSeenRequest);
exports.SendPollInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessagePollRequest);
exports.SendPollVoteInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessagePollVoteRequest);
exports.SendLocationInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageLocationRequest);
exports.SendContactVcardInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageContactVcardRequest);
exports.SendButtonsReplyInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageButtonReply);
exports.ForwardMessageInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageForwardRequest);
exports.TypingInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.ChatRequest);
exports.SetReactionInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageReactionRequest);
exports.SetStarInput = (0, DtoToZod_1.DtoToZod)(chatting_dto_1.MessageStarRequest);
exports.NewMessageIdInput = zod_1.z.object({
    session: zod_1.z.string().describe('Session name'),
});
exports.SendEventInput = (0, DtoToZod_1.DtoToZod)(events_dto_1.EventMessage).extend({
    session: zod_1.z.string().describe('Session name'),
    chatId: zod_1.z.string().describe('Chat ID (e.g. 11111@c.us)'),
    reply_to: zod_1.z.string().optional().describe('Message ID to reply to'),
});
//# sourceMappingURL=send.zod.js.map