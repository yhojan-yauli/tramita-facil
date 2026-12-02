import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { APIInput } from '@waha/apps/mcp/tools/api.zod';
import { z } from 'zod';
export declare class ApiTools extends McpController {
    constructor(api: WAHASelf);
    openapi(): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    call({ path, method, body }: z.infer<typeof APIInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
