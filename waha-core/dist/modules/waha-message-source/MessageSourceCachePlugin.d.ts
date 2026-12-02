import { SessionPlugin } from '@waha/core/abc/session.plugin';
import { MessageSource } from '@waha/structures/responses.dto';
import { Observable } from 'rxjs';
export declare class MessageSourceCachePlugin extends SessionPlugin {
    private sentMessageIds;
    onSessionStatus(events$: Observable<any>): void;
    saveSentMessageId(id: string): void;
    getMessageSource(id: string): MessageSource | undefined;
    private close;
}
