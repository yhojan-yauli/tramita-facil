import { z } from 'zod';
export declare const StatusSessionInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const TextStatusInput: z.ZodObject<{
    id: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    linkPreview: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    contacts: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    text: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    linkPreviewHighQuality: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    backgroundColor: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    font: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ImageStatusInput: z.ZodObject<{
    id: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    contacts: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    file: z.ZodType<import("../../../structures/files.dto").RemoteFile | import("../../../structures/files.dto").BinaryFile, unknown, z.core.$ZodTypeInternals<import("../../../structures/files.dto").RemoteFile | import("../../../structures/files.dto").BinaryFile, unknown>>;
    caption: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const VoiceStatusInput: z.ZodObject<{
    id: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    contacts: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    file: z.ZodType<import("../../../structures/files.dto").VoiceBinaryFile | import("../../../structures/files.dto").VoiceRemoteFile, unknown, z.core.$ZodTypeInternals<import("../../../structures/files.dto").VoiceBinaryFile | import("../../../structures/files.dto").VoiceRemoteFile, unknown>>;
    convert: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    backgroundColor: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const VideoStatusInput: z.ZodObject<{
    id: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    contacts: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    file: z.ZodType<import("../../../structures/files.dto").VideoBinaryFile | import("../../../structures/files.dto").VideoRemoteFile, unknown, z.core.$ZodTypeInternals<import("../../../structures/files.dto").VideoBinaryFile | import("../../../structures/files.dto").VideoRemoteFile, unknown>>;
    convert: z.ZodType<boolean, unknown, z.core.$ZodTypeInternals<boolean, unknown>>;
    caption: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const DeleteStatusInput: z.ZodObject<{
    id: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    contacts: z.ZodType<string[], unknown, z.core.$ZodTypeInternals<string[], unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
