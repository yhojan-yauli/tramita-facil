import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { AppPurgeInput } from '@waha/apps/mcp/tools/apps.zod';
import { z } from 'zod';
export declare class AppsTools extends McpController {
    constructor(api: WAHASelf);
    purge({ app, session }: z.infer<typeof AppPurgeInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
