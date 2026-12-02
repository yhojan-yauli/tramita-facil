import { RawRuleOf } from '@casl/ability';
import { AppAbility, SessionActions } from './casl.types';
export declare function AdminRules(): RawRuleOf<AppAbility>[];
export declare function SessionRules(name: string, rules?: SessionActions | null): RawRuleOf<AppAbility>[];
