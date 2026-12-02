import { PhoneNumberResolution, PhoneNumberRule } from '@waha/apps/phone-numbers/rules/PhoneNumberRule';
export declare class RegexpPhoneNumberRule implements PhoneNumberRule {
    readonly regexp: RegExp;
    readonly replace: string | null;
    constructor(regexp: RegExp | string, replace?: string | null);
    matches(digits: string): boolean;
    resolve(digits: string): PhoneNumberResolution;
}
