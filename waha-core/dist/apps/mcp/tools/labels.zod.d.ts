import { z } from 'zod';
export declare const LabelsSessionInput: z.ZodObject<{
    session: z.ZodString;
}, z.core.$strip>;
export declare const LabelIdInput: z.ZodObject<{
    session: z.ZodString;
    labelId: z.ZodString;
}, z.core.$strip>;
export declare const LabelBodyInput: z.ZodObject<{
    name: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    colorHex: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    color: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    toDTO: z.ZodType<() => import("@waha/structures/labels.dto").LabelDTO, unknown, z.core.$ZodTypeInternals<() => import("@waha/structures/labels.dto").LabelDTO, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const LabelUpdateInput: z.ZodObject<{
    name: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    colorHex: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    color: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    toDTO: z.ZodType<() => import("@waha/structures/labels.dto").LabelDTO, unknown, z.core.$ZodTypeInternals<() => import("@waha/structures/labels.dto").LabelDTO, unknown>>;
    session: z.ZodString;
    labelId: z.ZodString;
}, z.core.$strip>;
export declare const LabelChatInput: z.ZodObject<{
    session: z.ZodString;
    chatId: z.ZodString;
}, z.core.$strip>;
export declare const SetChatLabelsInput: z.ZodObject<{
    labels: z.ZodType<import("@waha/structures/labels.dto").LabelID[], unknown, z.core.$ZodTypeInternals<import("@waha/structures/labels.dto").LabelID[], unknown>>;
    session: z.ZodString;
    chatId: z.ZodString;
}, z.core.$strip>;
