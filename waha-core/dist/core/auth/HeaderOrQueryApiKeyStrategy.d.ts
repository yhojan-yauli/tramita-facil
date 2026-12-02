import { Request } from 'express';
import { Strategy as PassportStrategy } from 'passport-strategy';
type VerifyCallback = (err: Error | null, user?: object, info?: object) => void;
type VerifyFunction = (apiKey: string, verified: VerifyCallback, req?: Request) => void;
export declare class HeaderOrQueryApiKeyStrategy extends PassportStrategy {
    fail: (info: object, status: unknown) => void;
    error: (err: Error) => void;
    success: (user: object, info?: object) => void;
    name: string;
    passReqToCallback: boolean;
    verify: VerifyFunction;
    constructor(passReqToCallback: boolean, verify: VerifyFunction);
    authenticate(req: Request): void;
}
export {};
