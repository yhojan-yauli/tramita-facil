import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { ProfileNameInput, ProfilePictureInput, ProfileSessionInput, ProfileStatusInput } from '@waha/apps/mcp/tools/profile.zod';
export declare class ProfileTools extends McpController {
    constructor(api: WAHASelf);
    get({ session }: z.infer<typeof ProfileSessionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setName({ session, ...body }: z.infer<typeof ProfileNameInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setStatus({ session, ...body }: z.infer<typeof ProfileStatusInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setPicture({ session, ...body }: z.infer<typeof ProfilePictureInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    deletePicture({ session }: z.infer<typeof ProfileSessionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
