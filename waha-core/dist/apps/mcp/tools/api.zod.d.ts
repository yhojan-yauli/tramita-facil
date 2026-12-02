import { z } from 'zod';
export declare const APIInput: z.ZodObject<{
    path: z.ZodString;
    method: z.ZodEnum<{
        GET: "GET";
        DELETE: "DELETE";
        POST: "POST";
        PATCH: "PATCH";
    }>;
    body: z.ZodOptional<z.ZodAny>;
}, z.core.$strip>;
