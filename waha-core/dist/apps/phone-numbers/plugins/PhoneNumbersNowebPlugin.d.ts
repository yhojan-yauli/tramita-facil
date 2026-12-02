import { PhoneNumbersCorePlugin } from '@waha/apps/phone-numbers/plugins/PhoneNumbersCorePlugin';
export declare class PhoneNumbersNowebPlugin extends PhoneNumbersCorePlugin {
    protected lookupKnownChatId(candidates: string[]): Promise<string | null>;
}
