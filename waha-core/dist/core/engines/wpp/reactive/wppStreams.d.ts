import { Observable } from 'rxjs';
import { Whatsapp as WPPWhatsapp } from '@wppconnect-team/wppconnect';
import { EnginePayload } from '@waha/structures/webhooks.dto';
export interface WppStreams {
    onMessage: Observable<EnginePayload>;
    onAnyMessage: Observable<EnginePayload>;
    onAck: Observable<EnginePayload>;
    onMessageEdit: Observable<EnginePayload>;
    onNotificationMessage: Observable<EnginePayload>;
    onParticipantsChanged: Observable<EnginePayload>;
    onStateChange: Observable<EnginePayload>;
    onStreamChange: Observable<EnginePayload>;
    onIncomingCall: Observable<EnginePayload>;
    onInterfaceChange: Observable<EnginePayload>;
    onPresenceChanged: Observable<EnginePayload>;
    onLiveLocation: Observable<EnginePayload>;
    onAddedToGroup: Observable<EnginePayload>;
    onRevokedMessage: Observable<EnginePayload>;
    onReactionMessage: Observable<EnginePayload>;
    onPollResponse: Observable<EnginePayload>;
    onUpdateLabel: Observable<EnginePayload>;
    onOrderStatusUpdate: Observable<EnginePayload>;
}
type _AssertWppStreams = keyof WppStreams extends keyof WPPWhatsapp ? true : never;
export declare const _assertWppStreams: _AssertWppStreams;
export declare function buildWppStreams(wpp: WPPWhatsapp): WppStreams;
export {};
