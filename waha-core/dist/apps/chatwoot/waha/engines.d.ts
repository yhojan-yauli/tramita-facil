import type { proto } from '@adiwajshing/baileys';
import { WhatsAppMessage } from '@waha/apps/chatwoot/storage';
import { WAMessage } from '@waha/structures/responses.dto';
import { CallData } from '@waha/structures/calls.dto';
export interface QuotedMedia {
    url?: string;
    directPath: string;
    mediaKey?: string;
    mimetype: string;
    mediaType: string;
}
interface IEngineHelper {
    ChatID(message: WAMessage | any): string;
    PhoneNumber(message: WAMessage | any): string | null;
    CallChatID(call: CallData | any): string;
    IsReplyToStatus(message: WAMessage, protoMessage: proto.Message | null): boolean;
    WhatsAppMessageKeys(message: any): WhatsAppMessage;
    IterateMessages<T extends {
        timestamp: number;
    }>(messages: AsyncGenerator<T>): AsyncGenerator<T>;
    ContactIsMy(contact: any): any;
    FilterChatIdsForMessages(chats: string[]): string[];
    SupportsAllChatForMessage(): boolean;
    ExtractQuotedMedia(replyData: any): QuotedMedia | null;
}
export declare const EngineHelper: IEngineHelper;
export {};
