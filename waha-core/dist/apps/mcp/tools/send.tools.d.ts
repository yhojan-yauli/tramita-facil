import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { z } from 'zod';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { ForwardMessageInput, NewMessageIdInput, SendEventInput, SendButtonsInput, SendButtonsReplyInput, SendContactVcardInput, SendFileInput, SendImageInput, SendLinkCustomPreviewInput, SendListInput, SendLocationInput, SendPollInput, SendPollVoteInput, SendSeenInput, SendStickerInput, SendTextInput, SendVideoInput, SendVoiceInput, SetReactionInput, SetStarInput, TypingInput } from '@waha/apps/mcp/tools/send.zod';
export declare class SendTools extends McpController {
    constructor(api: WAHASelf);
    sendText(data: z.infer<typeof SendTextInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendImage(data: z.infer<typeof SendImageInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendFile(data: z.infer<typeof SendFileInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendVoice(data: z.infer<typeof SendVoiceInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendVideo(data: z.infer<typeof SendVideoInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendSticker(data: z.infer<typeof SendStickerInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendLinkCustomPreview(data: z.infer<typeof SendLinkCustomPreviewInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendButtons(data: z.infer<typeof SendButtonsInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendList(data: z.infer<typeof SendListInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendSeen(data: z.infer<typeof SendSeenInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendPoll(data: z.infer<typeof SendPollInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendPollVote(data: z.infer<typeof SendPollVoteInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendLocation(data: z.infer<typeof SendLocationInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendContactVcard(data: z.infer<typeof SendContactVcardInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendButtonsReply(data: z.infer<typeof SendButtonsReplyInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    forwardMessage(data: z.infer<typeof ForwardMessageInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    startTyping(data: z.infer<typeof TypingInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    stopTyping(data: z.infer<typeof TypingInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setReaction(data: z.infer<typeof SetReactionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setStar(data: z.infer<typeof SetStarInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendEvent({ session, chatId, reply_to, ...event }: z.infer<typeof SendEventInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    newMessageId({ session }: z.infer<typeof NewMessageIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
