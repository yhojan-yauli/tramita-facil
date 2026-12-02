import { IncomingMessage } from 'http';
import { ApiKeyStrategy } from '@waha/core/auth/apiKey.strategy';
export declare class WebSocketAuth {
    private strategy;
    constructor(strategy: ApiKeyStrategy);
    validateRequest(request: IncomingMessage): Promise<import("@waha/core/auth/apiKey.strategy").User>;
    private getKeyFromQueryParams;
}
