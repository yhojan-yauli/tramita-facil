import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { ContactCheckExistsInput, ContactGetInput, ContactProfilePictureInput, ContactRequestInput, ContactsGetAllInput, ContactUpsertInput } from '@waha/apps/mcp/tools/contacts.zod';
export declare class ContactTools extends McpController {
    constructor(api: WAHASelf);
    getAll({ session, ...query }: z.infer<typeof ContactsGetAllInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    get({ session, id }: z.infer<typeof ContactGetInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    checkExists(query: z.infer<typeof ContactCheckExistsInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getAbout({ session, id }: z.infer<typeof ContactGetInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getProfilePicture(query: z.infer<typeof ContactProfilePictureInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    block(body: z.infer<typeof ContactRequestInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    unblock(body: z.infer<typeof ContactRequestInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    upsert({ session, chatId, ...body }: z.infer<typeof ContactUpsertInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
