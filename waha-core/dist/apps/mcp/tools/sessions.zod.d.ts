import { z } from 'zod';
import { ListSessionsQuery, SessionCreateRequest } from '@waha/structures/sessions.dto';
export declare const SessionNameInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const SessionListInput: z.ZodObject<import("@waha/apps/mcp/schemas/DtoToZod").DtoShape<ListSessionsQuery>, z.core.$strip>;
export declare const SessionCreateInput: z.ZodObject<import("@waha/apps/mcp/schemas/DtoToZod").DtoShape<SessionCreateRequest>, z.core.$strip>;
export declare const SessionUpdateInput: z.ZodObject<{
    config: z.ZodType<import("@waha/structures/sessions.dto").SessionConfig, unknown, z.core.$ZodTypeInternals<import("@waha/structures/sessions.dto").SessionConfig, unknown>>;
    apps: z.ZodType<import("../../chatwoot/storage").App<any>[], unknown, z.core.$ZodTypeInternals<import("../../chatwoot/storage").App<any>[], unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const SessionLogoutInput: z.ZodObject<{
    apps: z.ZodType<import("@waha/structures/sessions.dto").SessionLogoutAppsOptions, unknown, z.core.$ZodTypeInternals<import("@waha/structures/sessions.dto").SessionLogoutAppsOptions, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
