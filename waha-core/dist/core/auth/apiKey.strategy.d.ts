import { IApiKeyAuth } from '@waha/core/auth/auth';
import { SessionActions } from '@waha/core/auth/casl.types';
import { HeaderOrQueryApiKeyStrategy } from '@waha/core/auth/HeaderOrQueryApiKeyStrategy';
import { ApiKeyAuthService } from './ApiKeyAuthService';
export interface User {
    isAdmin: boolean;
    session?: string;
    actions?: SessionActions | null;
}
declare const ApiKeyStrategy_base: new (passReqToCallback: boolean) => HeaderOrQueryApiKeyStrategy & {
    validate(...args: any[]): unknown;
};
export declare class ApiKeyStrategy extends ApiKeyStrategy_base {
    private auth;
    private apiKeyService;
    constructor(auth: IApiKeyAuth, apiKeyService: ApiKeyAuthService);
    validate(apikey: string, done: (err?: any, user?: User) => void): void;
    user(apikey: string): Promise<User>;
}
export {};
