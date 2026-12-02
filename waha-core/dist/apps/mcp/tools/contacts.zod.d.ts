import { z } from 'zod';
import { ContactProfilePictureQuery, ContactRequest } from '@waha/structures/contacts.dto';
import { CheckNumberStatusQuery } from '@waha/structures/chatting.dto';
export declare const ContactsGetAllInput: z.ZodObject<{
    limit: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    offset: z.ZodType<number, unknown, z.core.$ZodTypeInternals<number, unknown>>;
    sortBy: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    sortOrder: z.ZodType<import("../../../structures/pagination.dto").SortOrder, unknown, z.core.$ZodTypeInternals<import("../../../structures/pagination.dto").SortOrder, unknown>>;
    session: z.ZodString;
}, z.core.$strip>;
export declare const ContactGetInput: z.ZodObject<{
    session: z.ZodString;
    id: z.ZodString;
}, z.core.$strip>;
export declare const ContactCheckExistsInput: z.ZodObject<import("@waha/apps/mcp/schemas/DtoToZod").DtoShape<CheckNumberStatusQuery>, z.core.$strip>;
export declare const ContactProfilePictureInput: z.ZodObject<import("@waha/apps/mcp/schemas/DtoToZod").DtoShape<ContactProfilePictureQuery>, z.core.$strip>;
export declare const ContactRequestInput: z.ZodObject<import("@waha/apps/mcp/schemas/DtoToZod").DtoShape<ContactRequest>, z.core.$strip>;
export declare const ContactUpsertInput: z.ZodObject<{
    firstName: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    lastName: z.ZodType<string, unknown, z.core.$ZodTypeInternals<string, unknown>>;
    session: z.ZodString;
    chatId: z.ZodString;
}, z.core.$strip>;
