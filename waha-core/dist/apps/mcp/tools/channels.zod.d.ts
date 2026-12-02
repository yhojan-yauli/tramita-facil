import { z } from 'zod';
export declare const ChannelsListInput: z.ZodObject<{
    role: z.ZodType<import("@waha/structures/channels.dto").ChannelRoleFilter, unknown, z.core.$ZodTypeInternals<import("@waha/structures/channels.dto").ChannelRoleFilter, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ChannelCreateInput: z.ZodObject<{
    name: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    description: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    picture: z.ZodType<import("../../../structures/files.dto").RemoteFile | import("../../../structures/files.dto").BinaryFile, unknown, z.core.$ZodTypeInternals<import("../../../structures/files.dto").RemoteFile | import("../../../structures/files.dto").BinaryFile, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ChannelIdInput: z.ZodObject<{
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const ChannelPreviewMessagesInput: z.ZodObject<{
    limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    downloadMedia: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    downloadMediaMimetypes: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const ChannelSearchByViewInput: z.ZodObject<{
    limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    startCursor: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    view: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    countries: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    categories: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ChannelSearchByTextInput: z.ZodObject<{
    text: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    startCursor: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    categories: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ChannelSearchMetaInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
