import { WebJSPresence } from '@waha/core/engines/webjs/types';
import { GetChatMessagesFilter } from '@waha/structures/chats.dto';
import { Label } from '@waha/structures/labels.dto';
import { LidToPhoneNumber } from '@waha/structures/lids.dto';
import { PaginationParams } from '@waha/structures/pagination.dto';
import { TextStatus } from '@waha/structures/status.dto';
import { EventEmitter } from 'events';
import { Logger } from 'pino';
import { Client, Message as WebjsMessage } from 'whatsapp-web.js';
export interface WebjsChannelMessage {
    message: WebjsMessage;
    reactions: ChannelMessageReaction[];
    viewCount: number;
}
declare class ChannelMessageReaction {
    reaction: string;
    count: number;
}
export declare class WebjsClientCore extends Client {
    protected tags: boolean;
    protected logger: Logger;
    events: EventEmitter<[never]>;
    private wpage;
    private injecting;
    constructor(options: any, tags: boolean, logger: Logger);
    private injectUtils;
    initialize(): Promise<void>;
    injectWaha(): Promise<void>;
    hideWhatsNewModal(): Promise<boolean>;
    attachCustomEventListeners(): Promise<void>;
    attachPresenceEvents(): Promise<void>;
    attachMemberTagEvents(): Promise<void>;
    attachTagsEvents(): Promise<void>;
    destroy(): Promise<void>;
    setPushName(name: string): Promise<void>;
    unpair(): Promise<void>;
    createLabel(name: string, color: number): Promise<number>;
    deleteLabel(label: Label): Promise<any>;
    updateLabel(label: Label): Promise<any>;
    getChats(pagination?: PaginationParams, filter?: {
        ids?: string[];
    }): Promise<any[]>;
    protected ensureWahaInjected(): Promise<void>;
    sendTextStatus(status: TextStatus): Promise<any>;
    getMessages(chatId: string, filter: GetChatMessagesFilter, pagination: PaginationParams): Promise<any[]>;
    getAllLids(pagination: PaginationParams): Promise<Array<LidToPhoneNumber>>;
    getLidsCount(): Promise<number>;
    findPNByLid(lid: string): Promise<string>;
    findLIDByPhoneNumber(phoneNumber: string): Promise<string>;
    private getPresenceKey;
    subscribePresence(chatId: string): Promise<void>;
    private getCurrentPresence;
    getPresence(chatId: string): Promise<WebJSPresence[]>;
    channelFetchMessageByInvite(inviteCode: string, limit: number): Promise<WebjsChannelMessage[]>;
    searchChannelsView(params: any): Promise<any>;
    searchChannelsText(params: any): Promise<any>;
}
export {};
