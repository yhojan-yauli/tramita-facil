import { CallsAppConfig } from '@waha/apps/calls/dto/config.dto';
import { SessionPlugin } from '@waha/core/abc/session.plugin';
import { CallData } from '@waha/structures/calls.dto';
import { Observable } from 'rxjs';
export declare class CallsPlugin extends SessionPlugin<CallsAppConfig> {
    onCallReceived(calls$: Observable<CallData>): void;
    private configFor;
    private handleCall;
    private rejectCall;
    private replyWithTyping;
    private setTyping;
    private setPaused;
}
