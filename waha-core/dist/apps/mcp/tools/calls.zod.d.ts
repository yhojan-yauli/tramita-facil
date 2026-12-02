import { z } from 'zod';
export declare const RejectCallInput: z.ZodObject<{
    id: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    from: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
