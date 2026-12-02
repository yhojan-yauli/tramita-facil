import { UniqueAppResolver } from '@waha/apps/app_sdk/services/UniqueAppResolver';
import { MexicanPhoneNumbersAppService } from '@waha/apps/mexican-phone-numbers/services/MexicanPhoneNumbersAppService';
import { PhoneNumbersCacheController } from '@waha/apps/phone-numbers/api/PhoneNumbersCacheController';
import { SessionManager } from '@waha/core/abc/manager.abc';
export declare class MexicanPhoneNumbersController extends PhoneNumbersCacheController {
    constructor(manager: SessionManager, resolver: UniqueAppResolver, appService: MexicanPhoneNumbersAppService);
}
