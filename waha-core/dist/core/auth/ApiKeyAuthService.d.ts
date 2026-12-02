import { User } from '@waha/core/auth/apiKey.strategy';
import { SessionManager } from '@waha/core/abc/manager.abc';
export declare class ApiKeyAuthService {
    private manager;
    constructor(manager: SessionManager);
    get(apikey: string): Promise<User | null>;
}
