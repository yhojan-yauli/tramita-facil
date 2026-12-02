import { z } from 'zod';
export declare const ProfileSessionInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const ProfileNameInput: z.ZodObject<{
    name: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ProfileStatusInput: z.ZodObject<{
    status: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ProfilePictureInput: z.ZodObject<{
    file: z.ZodType<import("../../../structures/files.dto").RemoteFile | import("../../../structures/files.dto").BinaryFile, unknown, z.core.$ZodTypeInternals<import("../../../structures/files.dto").RemoteFile | import("../../../structures/files.dto").BinaryFile, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
