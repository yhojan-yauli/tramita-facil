import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { ScopedKeyInput } from '@waha/apps/mcp/tools/keys.zod';
export declare class KeysTools extends McpController {
    constructor(api: WAHASelf);
    getScopedKey({ session, scope }: z.infer<typeof ScopedKeyInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
