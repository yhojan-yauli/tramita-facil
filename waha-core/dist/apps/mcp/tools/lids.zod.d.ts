import { z } from 'zod';
export declare const LidsListInput: z.ZodObject<{
    limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    offset: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const LidsSessionInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const LidInput: z.ZodObject<{
    session: z.ZodString;
    lid: z.ZodString;
}, z.core.$strip>;
export declare const PhoneNumberInput: z.ZodObject<{
    session: z.ZodString;
    phoneNumber: z.ZodString;
}, z.core.$strip>;
