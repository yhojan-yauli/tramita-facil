import { SessionPlugin } from '@waha/core/abc/session.plugin';
import { SessionInfo } from '@waha/structures/sessions.dto';
export declare class SessionRuntimeInfoPlugin extends SessionPlugin {
    getSessionInfo(info: SessionInfo): SessionInfo;
}
