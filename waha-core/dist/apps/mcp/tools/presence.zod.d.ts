import { z } from 'zod';
export declare const PresenceSessionInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const PresenceSetInput: z.ZodObject<{
    chatId: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    presence: z.ZodType<import("../../../structures/enums.dto").WAHAPresenceStatus, unknown, z.core.$ZodTypeInternals<import("../../../structures/enums.dto").WAHAPresenceStatus, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const PresenceChatInput: z.ZodObject<{
    session: z.ZodString;
    chatId: z.ZodString;
}, z.core.$strip>;
