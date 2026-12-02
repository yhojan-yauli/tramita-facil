export interface PhoneNumberResolution {
    candidates: string[];
    fallback: string;
}
export interface PhoneNumberRule {
    matches(digits: string): boolean;
    resolve(digits: string): PhoneNumberResolution | null;
}
