import { z } from 'zod';
export declare const ScopedKeyInput: z.ZodObject<{
    session: z.ZodString;
    scope: z.ZodEnum<{
        control: "control";
        media: "media";
    }>;
}, z.core.$strip>;
