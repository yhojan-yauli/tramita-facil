import { SessionLogoutDeprecatedRequest, SessionStartDeprecatedRequest, SessionStopDeprecatedRequest } from '@waha/structures/sessions.deprecated.dto';
import { WhatsappSession } from '../core/abc/session.abc';
import { ListSessionsQuery, MeInfo, MessageCappingData, ReachoutTimelockData, SessionCreateRequest, SessionDTO, SessionInfo, SessionInfoQuery, SessionLogoutRequest, SessionUpdateRequest } from '../structures/sessions.dto';
import { SessionService } from '@waha/core/services/SessionService';
declare class SessionsController {
    private readonly sessionService;
    constructor(sessionService: SessionService);
    list(query: ListSessionsQuery, req: any): Promise<SessionInfo[]>;
    get(name: string, query: SessionInfoQuery): Promise<SessionInfo>;
    getMe(session: WhatsappSession): MeInfo | null;
    fetchMessageCapping(session: WhatsappSession): Promise<MessageCappingData>;
    fetchReachoutTimelock(session: WhatsappSession): Promise<ReachoutTimelockData>;
    create(request: SessionCreateRequest): Promise<SessionDTO>;
    update(name: string, request: SessionUpdateRequest): Promise<SessionDTO>;
    delete(name: string): Promise<void>;
    start(name: string): Promise<SessionDTO>;
    stop(name: string): Promise<SessionDTO>;
    logout(name: string, request?: SessionLogoutRequest): Promise<SessionDTO>;
    restart(name: string): Promise<SessionDTO>;
    DEPRACATED_start(request: SessionStartDeprecatedRequest): Promise<SessionDTO>;
    DEPRECATED_stop(request: SessionStopDeprecatedRequest): Promise<void>;
    DEPRECATED_logout(request: SessionLogoutDeprecatedRequest): Promise<void>;
}
export { SessionsController };
