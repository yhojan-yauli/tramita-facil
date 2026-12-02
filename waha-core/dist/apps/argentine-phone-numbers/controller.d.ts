import { UniqueAppResolver } from '@waha/apps/app_sdk/services/UniqueAppResolver';
import { ArgentinePhoneNumbersAppService } from '@waha/apps/argentine-phone-numbers/services/ArgentinePhoneNumbersAppService';
import { PhoneNumbersCacheController } from '@waha/apps/phone-numbers/api/PhoneNumbersCacheController';
import { SessionManager } from '@waha/core/abc/manager.abc';
export declare class ArgentinePhoneNumbersController extends PhoneNumbersCacheController {
    constructor(manager: SessionManager, resolver: UniqueAppResolver, appService: ArgentinePhoneNumbersAppService);
}
