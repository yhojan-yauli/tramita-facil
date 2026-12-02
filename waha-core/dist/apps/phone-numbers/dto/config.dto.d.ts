import * as ms from 'ms';
export declare const DEFAULT_MEMORY_TTL: ms.StringValue;
export declare const DEFAULT_PERSISTENT_TTL: ms.StringValue;
export declare class PhoneNumbersCacheConfig {
    memoryTtl?: string;
    persistent?: boolean;
    persistentTtl?: string;
}
export declare class PhoneNumbersBaseConfig {
    strict?: boolean;
    lookup?: boolean;
    cache?: PhoneNumbersCacheConfig;
}
export declare class PhoneNumbersRuleConfig {
    regexp: string;
    replace?: string;
}
export declare class PhoneNumbersAppConfig extends PhoneNumbersBaseConfig {
    rules?: PhoneNumbersRuleConfig[];
}
