import { PhoneNumberResolution, PhoneNumberRule } from '@waha/apps/phone-numbers/rules/PhoneNumberRule';
export declare const BR_PHONE_DDD_LOOKUP_MIN = 31;
export declare const BR_PHONE_DDD_LOOKUP_MAX = 99;
export declare function isBrazilCountryCode(digits: string): boolean;
export declare function isMalformedBrazilPhone(digits: string): boolean;
export declare function isBrazilPhone(digits: string): boolean;
export declare function getBrazilDdd(digits: string): number;
export declare function getBrazilLocalPart(digits: string): string;
export declare function isBrazilLandline(digits: string): boolean;
export declare function isBrazilMobile(digits: string): boolean;
export declare function normalizeBrazilTollFreeDigits(digits: string): string | null;
export declare function needsBrazilWhatsAppLookup(digits: string): boolean;
export declare function normalizeBrazilMobileForSendDigits(digits: string): string;
export declare function generateBrazilMobileLookupCandidates(digits: string): string[];
export declare class BrazilianPhoneNumberRule implements PhoneNumberRule {
    matches(digits: string): boolean;
    resolve(digits: string): PhoneNumberResolution | null;
}
