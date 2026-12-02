"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChannelSearchMetaInput = exports.ChannelSearchByTextInput = exports.ChannelSearchByViewInput = exports.ChannelPreviewMessagesInput = exports.ChannelIdInput = exports.ChannelCreateInput = exports.ChannelsListInput = void 0;
const zod_1 = require("zod");
const DtoToZod_1 = require("../schemas/DtoToZod");
const channels_dto_1 = require("../../../structures/channels.dto");
const SessionField = zod_1.z.string().describe('Session name');
const ChannelIdField = zod_1.z
    .string()
    .describe('Channel ID (123@newsletter) or invite code');
exports.ChannelsListInput = (0, DtoToZod_1.DtoToZod)(channels_dto_1.ListChannelsQuery).extend({
    session: SessionField,
});
exports.ChannelCreateInput = (0, DtoToZod_1.DtoToZod)(channels_dto_1.CreateChannelRequest).extend({
    session: SessionField,
});
exports.ChannelIdInput = zod_1.z.object({
    session: SessionField,
    id: ChannelIdField,
});
exports.ChannelPreviewMessagesInput = (0, DtoToZod_1.DtoToZod)(channels_dto_1.PreviewChannelMessages).extend({
    session: SessionField,
    id: ChannelIdField,
});
exports.ChannelSearchByViewInput = (0, DtoToZod_1.DtoToZod)(channels_dto_1.ChannelSearchByView).extend({
    session: SessionField,
});
exports.ChannelSearchByTextInput = (0, DtoToZod_1.DtoToZod)(channels_dto_1.ChannelSearchByText).extend({
    session: SessionField,
});
exports.ChannelSearchMetaInput = zod_1.z.object({
    session: SessionField,
});
//# sourceMappingURL=channels.zod.js.map