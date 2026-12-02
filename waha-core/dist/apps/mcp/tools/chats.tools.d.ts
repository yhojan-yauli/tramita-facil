import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { ChatInput, ChatMessageInput, ChatMessagesInput, ChatPictureInput, ChatsListInput, ChatsOverviewBodyInput, ChatsOverviewInput, DeleteMessageInput, EditMessageInput, PinMessageInput, ReadChatMessagesInput, UnpinMessageInput } from '@waha/apps/mcp/tools/chats.zod';
export declare class ChatTools extends McpController {
    constructor(api: WAHASelf);
    list({ session, ...pagination }: z.infer<typeof ChatsListInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    overview({ session, ...params }: z.infer<typeof ChatsOverviewInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    overviewPost({ session, ...body }: z.infer<typeof ChatsOverviewBodyInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    deleteChat({ session, chatId }: z.infer<typeof ChatInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getPicture({ session, chatId, refresh, }: z.infer<typeof ChatPictureInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getMessages({ session, chatId, _data, ...query }: z.infer<typeof ChatMessagesInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    readMessages({ session, chatId, ...query }: z.infer<typeof ReadChatMessagesInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getMessage({ session, chatId, messageId, ...query }: z.infer<typeof ChatMessageInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    pinMessage({ session, chatId, messageId, duration, }: z.infer<typeof PinMessageInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    unpinMessage({ session, chatId, messageId, }: z.infer<typeof UnpinMessageInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    clearMessages({ session, chatId }: z.infer<typeof ChatInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    deleteMessage({ session, chatId, messageId, }: z.infer<typeof DeleteMessageInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    editMessage({ session, chatId, messageId, ...body }: z.infer<typeof EditMessageInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    archiveChat({ session, chatId }: z.infer<typeof ChatInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    unarchiveChat({ session, chatId }: z.infer<typeof ChatInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    unreadChat({ session, chatId }: z.infer<typeof ChatInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
