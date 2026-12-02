"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrazilianPhoneNumberRule = exports.BR_PHONE_DDD_LOOKUP_MAX = exports.BR_PHONE_DDD_LOOKUP_MIN = void 0;
exports.isBrazilCountryCode = isBrazilCountryCode;
exports.isMalformedBrazilPhone = isMalformedBrazilPhone;
exports.isBrazilPhone = isBrazilPhone;
exports.getBrazilDdd = getBrazilDdd;
exports.getBrazilLocalPart = getBrazilLocalPart;
exports.isBrazilLandline = isBrazilLandline;
exports.isBrazilMobile = isBrazilMobile;
exports.normalizeBrazilTollFreeDigits = normalizeBrazilTollFreeDigits;
exports.needsBrazilWhatsAppLookup = needsBrazilWhatsAppLookup;
exports.normalizeBrazilMobileForSendDigits = normalizeBrazilMobileForSendDigits;
exports.generateBrazilMobileLookupCandidates = generateBrazilMobileLookupCandidates;
const COUNTRY_CODE = '55';
const LANDLINE_FIRST_DIGIT = /^[2-5]/;
const MOBILE_FIRST_DIGIT = /^[6-9]/;
exports.BR_PHONE_DDD_LOOKUP_MIN = 31;
exports.BR_PHONE_DDD_LOOKUP_MAX = 99;
const BR_PHONE_MIN_LENGTH = 12;
const BR_PHONE_MAX_LENGTH = 13;
function isBrazilCountryCode(digits) {
    return digits.startsWith(COUNTRY_CODE);
}
function isMalformedBrazilPhone(digits) {
    if (!isBrazilCountryCode(digits)) {
        return false;
    }
    return (digits.length < BR_PHONE_MIN_LENGTH || digits.length > BR_PHONE_MAX_LENGTH);
}
function isBrazilPhone(digits) {
    return digits.startsWith(COUNTRY_CODE) && digits.length >= 12;
}
function getBrazilDdd(digits) {
    return parseInt(digits.substring(2, 4), 10);
}
function getBrazilLocalPart(digits) {
    return digits.substring(4);
}
function isBrazilLandline(digits) {
    if (!isBrazilPhone(digits)) {
        return false;
    }
    const local = getBrazilLocalPart(digits);
    if (local.length !== 8) {
        return false;
    }
    return LANDLINE_FIRST_DIGIT.test(local);
}
function isBrazilMobile(digits) {
    if (!isBrazilPhone(digits) || isBrazilLandline(digits)) {
        return false;
    }
    const local = getBrazilLocalPart(digits);
    if (local.length === 8) {
        return MOBILE_FIRST_DIGIT.test(local);
    }
    if (local.length === 9 && local[0] === '9') {
        return true;
    }
    return false;
}
const BR_TOLLFREE_DIALED = /^0800\d{7}$/;
const BR_TOLLFREE_DIALED_CC = /^550800\d{7}$/;
function normalizeBrazilTollFreeDigits(digits) {
    if (BR_TOLLFREE_DIALED.test(digits)) {
        return `${COUNTRY_CODE}${digits.slice(1)}`;
    }
    if (BR_TOLLFREE_DIALED_CC.test(digits)) {
        return `${COUNTRY_CODE}${digits.slice(3)}`;
    }
    return null;
}
function needsBrazilWhatsAppLookup(digits) {
    if (!isBrazilMobile(digits)) {
        return false;
    }
    const ddd = getBrazilDdd(digits);
    return ddd >= exports.BR_PHONE_DDD_LOOKUP_MIN && ddd <= exports.BR_PHONE_DDD_LOOKUP_MAX;
}
function normalizeBrazilMobileForSendDigits(digits) {
    if (!isBrazilMobile(digits)) {
        return digits;
    }
    const ddd = getBrazilDdd(digits);
    if (ddd >= exports.BR_PHONE_DDD_LOOKUP_MIN) {
        return digits;
    }
    const local = getBrazilLocalPart(digits);
    if (local.length === 8 && MOBILE_FIRST_DIGIT.test(local)) {
        return `${COUNTRY_CODE}${ddd}9${local}`;
    }
    return digits;
}
function generateBrazilMobileLookupCandidates(digits) {
    if (!isBrazilMobile(digits)) {
        return [digits];
    }
    const ddd = digits.substring(2, 4);
    const local = getBrazilLocalPart(digits);
    let without9 = digits;
    let with9 = digits;
    if (local.length === 9 && local[0] === '9') {
        without9 = `${COUNTRY_CODE}${ddd}${local.substring(1)}`;
        with9 = `${COUNTRY_CODE}${ddd}${local}`;
    }
    else if (local.length === 8) {
        without9 = `${COUNTRY_CODE}${ddd}${local}`;
        with9 = `${COUNTRY_CODE}${ddd}9${local}`;
    }
    const candidates = [without9, with9];
    return [...new Set(candidates)];
}
class BrazilianPhoneNumberRule {
    matches(digits) {
        return isBrazilCountryCode(digits) || BR_TOLLFREE_DIALED.test(digits);
    }
    resolve(digits) {
        const tollFree = normalizeBrazilTollFreeDigits(digits);
        if (tollFree) {
            return { candidates: [], fallback: tollFree };
        }
        if (isMalformedBrazilPhone(digits)) {
            return null;
        }
        if (!isBrazilMobile(digits)) {
            return { candidates: [], fallback: digits };
        }
        const normalized = normalizeBrazilMobileForSendDigits(digits);
        if (!needsBrazilWhatsAppLookup(digits)) {
            return { candidates: [], fallback: normalized };
        }
        return {
            candidates: generateBrazilMobileLookupCandidates(digits),
            fallback: normalized,
        };
    }
}
exports.BrazilianPhoneNumberRule = BrazilianPhoneNumberRule;
//# sourceMappingURL=BrazilianPhoneNumberRule.js.map