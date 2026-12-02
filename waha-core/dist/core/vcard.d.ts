import { Contact, VCardContact } from '@waha/structures/chatting.dto';
export declare function toVcardV3(data: Contact | VCardContact): string;
export declare function normalizePN(phoneNumber: string): string;
export interface SimpleVCardInfo {
    fullName: string;
    phoneNumbers: string[];
    whatsappId: string | null;
}
export declare function parseVCardV3(vcardText: string): SimpleVCardInfo;
