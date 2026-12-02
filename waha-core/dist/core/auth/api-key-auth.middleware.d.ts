import { NestMiddleware } from '@nestjs/common';
import { IApiKeyAuth } from '@waha/core/auth/auth';
export declare class ApiKeyAuthMiddleware implements NestMiddleware {
    private auth;
    constructor(auth: IApiKeyAuth);
    use(req: any, res: any, next: () => void): void;
}
