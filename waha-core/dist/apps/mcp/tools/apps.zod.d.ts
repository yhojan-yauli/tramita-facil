import { AppName } from '@waha/apps/app_sdk/apps/apps';
import { z } from 'zod';
export declare const AppPurgeInput: z.ZodObject<{
    app: z.ZodEnum<typeof AppName>;
    session: z.ZodString;
}, z.core.$strip>;
