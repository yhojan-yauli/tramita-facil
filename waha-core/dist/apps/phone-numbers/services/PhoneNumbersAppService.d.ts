import { App } from '@waha/apps/app_sdk/dto/app.dto';
import { UniqueAppResolver } from '@waha/apps/app_sdk/services/UniqueAppResolver';
import { PhoneNumbersAppConfig, PhoneNumbersRuleConfig } from '@waha/apps/phone-numbers/dto/config.dto';
import { PhoneNumberRule } from '@waha/apps/phone-numbers/rules/PhoneNumberRule';
import { PhoneNumbersAppServiceBase } from '@waha/apps/phone-numbers/services/PhoneNumbersAppServiceBase';
export declare function RulesFromConfig(rules?: PhoneNumbersRuleConfig[]): PhoneNumberRule[];
export declare class PhoneNumbersAppService extends PhoneNumbersAppServiceBase<PhoneNumbersAppConfig> {
    constructor(resolver: UniqueAppResolver);
    validate(app: App<PhoneNumbersAppConfig>): void;
    protected rules(config: PhoneNumbersAppConfig): PhoneNumberRule[];
}
