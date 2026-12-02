import { UniqueAppResolver } from '@waha/apps/app_sdk/services/UniqueAppResolver';
import { BrazilianPhoneNumbersAppService } from '@waha/apps/brazilian-phone-numbers/services/BrazilianPhoneNumbersAppService';
import { PhoneNumbersCacheController } from '@waha/apps/phone-numbers/api/PhoneNumbersCacheController';
import { SessionManager } from '@waha/core/abc/manager.abc';
export declare class BrazilianPhoneNumbersController extends PhoneNumbersCacheController {
    constructor(manager: SessionManager, resolver: UniqueAppResolver, appService: BrazilianPhoneNumbersAppService);
}
