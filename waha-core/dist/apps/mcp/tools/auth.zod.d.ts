import { z } from 'zod';
export declare const AuthQRInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const ScreenshotInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const AuthRequestCodeInput: z.ZodObject<{
    method: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    phoneNumber: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    localeLanguage: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    localeCountry: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const AuthPasskeyChallengeInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const AuthPasskeyConfirmationInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const AuthPasskeySubmitInput: z.ZodObject<{
    type: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    id: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    rawId: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    response: z.ZodType<import("@waha/structures/auth.dto").PasskeyAssertionResponseData, unknown, z.core.$ZodTypeInternals<import("@waha/structures/auth.dto").PasskeyAssertionResponseData, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const AuthPasskeyConfirmInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
