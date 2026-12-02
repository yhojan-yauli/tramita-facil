import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { SessionCreateInput, SessionListInput, SessionLogoutInput, SessionNameInput, SessionUpdateInput } from '@waha/apps/mcp/tools/sessions.zod';
export declare class SessionTools extends McpController {
    constructor(api: WAHASelf);
    list(params: z.infer<typeof SessionListInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    get({ session }: z.infer<typeof SessionNameInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    create(body: z.infer<typeof SessionCreateInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    update({ session, ...body }: z.infer<typeof SessionUpdateInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    delete({ session }: z.infer<typeof SessionNameInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    start({ session }: z.infer<typeof SessionNameInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    stop({ session }: z.infer<typeof SessionNameInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    logout({ session, ...body }: z.infer<typeof SessionLogoutInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    restart({ session }: z.infer<typeof SessionNameInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    capping({ session }: z.infer<typeof SessionNameInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    timelock({ session }: z.infer<typeof SessionNameInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
