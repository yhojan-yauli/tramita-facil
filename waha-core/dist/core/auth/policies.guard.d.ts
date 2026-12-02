import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { CaslAbilityFactory } from '@waha/core/auth/casl.ability';
export declare class PoliciesGuard implements CanActivate {
    private readonly reflector;
    private readonly caslAbilityFactory;
    constructor(reflector: Reflector, caslAbilityFactory: CaslAbilityFactory);
    canActivate(context: ExecutionContext): boolean;
}
