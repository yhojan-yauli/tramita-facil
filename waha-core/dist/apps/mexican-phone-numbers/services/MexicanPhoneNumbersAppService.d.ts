import { UniqueAppResolver } from '@waha/apps/app_sdk/services/UniqueAppResolver';
import { MexicanPhoneNumbersAppConfig } from '@waha/apps/mexican-phone-numbers/dto';
import { MexicanPhoneNumbersCacheRepository } from '@waha/apps/mexican-phone-numbers/storage/MexicanPhoneNumbersCacheRepository';
import { PhoneNumberRule } from '@waha/apps/phone-numbers/rules/PhoneNumberRule';
import { PhoneNumbersAppServiceBase } from '@waha/apps/phone-numbers/services/PhoneNumbersAppServiceBase';
export declare class MexicanPhoneNumbersAppService extends PhoneNumbersAppServiceBase<MexicanPhoneNumbersAppConfig> {
    protected readonly Repository: typeof MexicanPhoneNumbersCacheRepository;
    constructor(resolver: UniqueAppResolver);
    protected rules(config: MexicanPhoneNumbersAppConfig): PhoneNumberRule[];
}
