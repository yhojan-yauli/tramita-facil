import type { proto } from '@adiwajshing/baileys';
import { ILogger } from '@waha/apps/app_sdk/ILogger';
import { WAHASelf, WAHASessionAPI } from '@waha/apps/app_sdk/waha/WAHASelf';
import { ChatWootMessagePartial } from '@waha/apps/chatwoot/consumers/waha/base';
import { Locale } from '@waha/apps/chatwoot/i18n/locale';
import { WAMessage } from '@waha/structures/responses.dto';
import { Job } from 'bullmq';
import { TextMessage } from './TextMessage';
export declare class StatusReplyMessage extends TextMessage {
    private readonly session;
    constructor(locale: Locale, logger: ILogger, waha: WAHASelf, job: Job, session: WAHASessionAPI);
    convert(payload: WAMessage, protoMessage: proto.Message | null): Promise<ChatWootMessagePartial | null>;
    private getStatusQuotedMessageInfo;
    private getWebjsMediaData;
    private downloadQuotedMediaAttachment;
    private fetchStatusMessage;
}
