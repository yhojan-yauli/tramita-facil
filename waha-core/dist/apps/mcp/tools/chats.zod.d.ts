import { z } from 'zod';
import { GetChatsOverviewParams, OverviewFilter } from '@waha/structures/chats.dto';
export declare const ChatsListInput: z.ZodObject<{
    limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    offset: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    sortBy: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    sortOrder: z.ZodType<import("../../../structures/pagination.dto").SortOrder, unknown, z.core.$ZodTypeInternals<import("../../../structures/pagination.dto").SortOrder, unknown>>;
    merge: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ChatsOverviewInput: z.ZodObject<{
    limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    offset: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    merge: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    ids: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ChatInput: z.ZodObject<{
    session: z.ZodString;
    chatId: z.ZodString;
}, z.core.$strip>;
export declare const ChatPictureInput: z.ZodObject<{
    refresh: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    session: z.ZodString;
    chatId: z.ZodString;
}, z.core.$strip>;
export declare const ChatMessagesInput: z.ZodObject<{
    limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    offset: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    sortBy: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    sortOrder: z.ZodType<import("../../../structures/pagination.dto").SortOrder, unknown, z.core.$ZodTypeInternals<import("../../../structures/pagination.dto").SortOrder, unknown>>;
    downloadMedia: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    downloadMediaMimetypes: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    merge: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    "filter.timestamp.lte": z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    "filter.timestamp.gte": z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    "filter.fromMe": z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    "filter.ack": z.ZodType<import("../../../structures/enums.dto").WAMessageAck, unknown, z.core.$ZodTypeInternals<import("../../../structures/enums.dto").WAMessageAck, unknown>>;
    session: z.ZodString;
    chatId: z.ZodString;
    _data: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, z.core.$strip>;
export declare const ReadChatMessagesInput: z.ZodObject<{
    days: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    messages: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    session: z.ZodString;
    chatId: z.ZodString;
}, z.core.$strip>;
export declare const ChatMessageInput: z.ZodObject<{
    downloadMedia: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    downloadMediaMimetypes: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    merge: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    session: z.ZodString;
    chatId: z.ZodString;
    messageId: z.ZodString;
}, z.core.$strip>;
export declare const PinMessageInput: z.ZodObject<{
    duration: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    session: z.ZodString;
    chatId: z.ZodString;
    messageId: z.ZodString;
}, z.core.$strip>;
export declare const UnpinMessageInput: z.ZodObject<{
    session: z.ZodString;
    chatId: z.ZodString;
    messageId: z.ZodString;
}, z.core.$strip>;
export declare const DeleteMessageInput: z.ZodObject<{
    session: z.ZodString;
    chatId: z.ZodString;
    messageId: z.ZodString;
}, z.core.$strip>;
export declare const EditMessageInput: z.ZodObject<{
    session: z.ZodString;
    chatId: z.ZodString;
    messageId: z.ZodString;
    text: z.ZodString;
    linkPreview: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, z.core.$strip>;
export declare const ChatsOverviewBodyInput: z.ZodObject<{
    session: z.ZodString;
    pagination: z.ZodObject<import("@waha/apps/mcp/schemas/DtoToZod").DtoShape<GetChatsOverviewParams>, z.core.$strip>;
    filter: z.ZodObject<import("@waha/apps/mcp/schemas/DtoToZod").DtoShape<OverviewFilter>, z.core.$strip>;
}, z.core.$strip>;
