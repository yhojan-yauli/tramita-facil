import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { EnvironmentInput, StopInput } from '@waha/apps/mcp/tools/server.zod';
export declare class ServerTools extends McpController {
    constructor(api: WAHASelf);
    version(): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    status(): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    environment(params: z.infer<typeof EnvironmentInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    stop(body: z.infer<typeof StopInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
