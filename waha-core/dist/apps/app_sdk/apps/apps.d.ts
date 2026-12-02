import { Type } from '@nestjs/common';
export declare enum AppName {
    argentinePhoneNumbers = "argentine-phone-numbers",
    brazilianPhoneNumbers = "brazilian-phone-numbers",
    chatwoot = "chatwoot",
    calls = "calls",
    mcp = "mcp",
    mexicanPhoneNumbers = "mexican-phone-numbers",
    phoneNumbers = "phone-numbers"
}
export declare const AppConfigClasses: Record<AppName, Type<any>>;
export declare function GetAppConfigClass(name: AppName): Type<any>;
