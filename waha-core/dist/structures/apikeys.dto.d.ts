import { SessionActions } from '@waha/core/auth/casl.types';
export declare class SessionActionsDTO implements SessionActions {
    read?: boolean;
    send?: boolean;
    control?: boolean;
    setting?: boolean;
    app?: boolean;
    delete?: boolean;
}
export declare class ApiKeyDTO {
    id: string;
    key: string;
    isActive: boolean;
    isAdmin: boolean;
    session: string | null;
    actions: SessionActions | null;
}
export declare class ScopedApiKeyRequest {
    session: string;
}
export declare class ApiKeyRequest {
    isAdmin: boolean;
    session: string | null;
    isActive: boolean;
    actions: SessionActionsDTO | null;
}
