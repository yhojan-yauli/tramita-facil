import { ILogger } from '@waha/apps/app_sdk/ILogger';
import { SendAttachment } from '@waha/apps/chatwoot/client/types';
import { ChatWootMessagePartial } from '@waha/apps/chatwoot/consumers/waha/base';
import { Locale } from '@waha/apps/chatwoot/i18n/locale';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import type { proto } from '@adiwajshing/baileys';
import { WAMessage } from '@waha/structures/responses.dto';
import { MessageToChatWootConverter } from '@waha/apps/chatwoot/messages/to/chatwoot';
import { Job } from 'bullmq';
import { WAMedia } from '@waha/structures/media.dto';
export declare class TextMessage implements MessageToChatWootConverter {
    protected readonly locale: Locale;
    protected readonly logger: ILogger;
    protected readonly waha: WAHASelf;
    protected readonly job: Job;
    constructor(locale: Locale, logger: ILogger, waha: WAHASelf, job: Job);
    convert(payload: WAMessage, protoMessage: proto.Message | null): Promise<ChatWootMessagePartial | null>;
    protected getAttachments(payload: {
        media?: WAMedia;
    }): Promise<SendAttachment[]>;
}
