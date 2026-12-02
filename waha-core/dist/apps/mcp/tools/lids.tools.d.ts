import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { LidInput, LidsListInput, LidsSessionInput, PhoneNumberInput } from '@waha/apps/mcp/tools/lids.zod';
export declare class LidTools extends McpController {
    constructor(api: WAHASelf);
    getAll({ session, ...query }: z.infer<typeof LidsListInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    count({ session }: z.infer<typeof LidsSessionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    findPNByLid({ session, lid }: z.infer<typeof LidInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    findLidByPN({ session, phoneNumber, }: z.infer<typeof PhoneNumberInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
