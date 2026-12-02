import { z } from 'zod';
export declare const EnvironmentInput: z.ZodObject<{
    all: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const StopInput: z.ZodObject<{
    force: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
