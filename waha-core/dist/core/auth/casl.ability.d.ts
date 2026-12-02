import { User } from './apiKey.strategy';
import { Action, AppAbility } from './casl.types';
export declare class CaslAbilityFactory {
    createForUser(user: User): AppAbility;
}
export declare function FilterSessions<T extends {
    name: string;
}>(ability: AppAbility, action: Action, sessions: T[]): T[];
