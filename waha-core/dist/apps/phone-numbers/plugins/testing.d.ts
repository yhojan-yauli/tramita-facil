import { PhoneNumbersCorePlugin } from '@waha/apps/phone-numbers/plugins/PhoneNumbersCorePlugin';
import { PhoneNumbersBaseConfig } from '@waha/apps/phone-numbers/dto/config.dto';
import { PhoneNumberRule } from '@waha/apps/phone-numbers/rules/PhoneNumberRule';
export declare const testLogger: any;
export declare function buildSession(): any;
export declare function buildConfig(overrides?: Partial<PhoneNumbersBaseConfig>): PhoneNumbersBaseConfig;
export interface BuildOptions {
    rules: PhoneNumberRule[];
    config?: Partial<PhoneNumbersBaseConfig>;
    repository?: any;
    pluginClass?: typeof PhoneNumbersCorePlugin;
}
export declare function buildPlugin(options: BuildOptions): {
    session: any;
    plugin: PhoneNumbersCorePlugin;
};
export declare function resolveChat(session: any, wid: string, method?: string): any;
export declare function stubLookup(session: any, answer: any): void;
