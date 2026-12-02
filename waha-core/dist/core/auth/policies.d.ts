import { ExecutionContext } from '@nestjs/common';
import { Action, AppAbility } from '@waha/core/auth/casl.types';
type GetSession = (req: any) => unknown;
export declare function CanSession(action: Action, name?: GetSession): (ability: AppAbility, context: ExecutionContext) => boolean;
export declare function FromParam(key?: string): GetSession;
export declare function FromBody(key?: string): GetSession;
export declare function FromQuery(key?: string): GetSession;
export declare function CanServer(action: Action): (ability: AppAbility, context: ExecutionContext) => boolean;
export {};
