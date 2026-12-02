import { SessionManager } from '../core/abc/manager.abc';
import { WhatsappSession } from '../core/abc/session.abc';
import { PasskeyAssertionRequest, PasskeyChallenge, PasskeyConfirmationResponse, QRCodeQuery, QRCodeValue, RequestCodeRequest } from '../structures/auth.dto';
declare class AuthController {
    private manager;
    constructor(manager: SessionManager);
    getQR(session: WhatsappSession, query: QRCodeQuery): Promise<Buffer | QRCodeValue>;
    requestCode(session: WhatsappSession, request: RequestCodeRequest): void;
    getPasskeyChallenge(session: WhatsappSession): PasskeyChallenge;
    submitPasskey(session: WhatsappSession, request: PasskeyAssertionRequest): Promise<void>;
    getPasskeyConfirmation(session: WhatsappSession): PasskeyConfirmationResponse;
    confirmPasskey(session: WhatsappSession): Promise<void>;
}
export { AuthController };
