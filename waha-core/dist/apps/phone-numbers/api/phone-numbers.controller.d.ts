import { UniqueAppResolver } from '@waha/apps/app_sdk/services/UniqueAppResolver';
import { PhoneNumbersCacheController } from '@waha/apps/phone-numbers/api/PhoneNumbersCacheController';
import { PhoneNumbersAppService } from '@waha/apps/phone-numbers/services/PhoneNumbersAppService';
import { SessionManager } from '@waha/core/abc/manager.abc';
export declare class PhoneNumbersController extends PhoneNumbersCacheController {
    constructor(manager: SessionManager, resolver: UniqueAppResolver, appService: PhoneNumbersAppService);
}
