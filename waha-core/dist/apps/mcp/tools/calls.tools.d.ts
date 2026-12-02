import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { RejectCallInput } from '@waha/apps/mcp/tools/calls.zod';
export declare class CallTools extends McpController {
    constructor(api: WAHASelf);
    rejectCall({ session, ...body }: z.infer<typeof RejectCallInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
