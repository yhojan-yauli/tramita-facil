import { ExecutionContext } from '@nestjs/common';
import { AppAbility } from './casl.types';
export declare const CHECK_POLICIES_KEY = "check_policies";
export type PolicyHandlerCallback = (ability: AppAbility, context: ExecutionContext) => boolean;
export type PolicyHandler = PolicyHandlerCallback;
export declare const CheckPolicies: (...handlers: PolicyHandler[]) => import("@nestjs/common").CustomDecorator<string>;
