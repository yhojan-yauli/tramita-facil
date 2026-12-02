import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { PresenceChatInput, PresenceSessionInput, PresenceSetInput } from '@waha/apps/mcp/tools/presence.zod';
export declare class PresenceTools extends McpController {
    constructor(api: WAHASelf);
    set({ session, ...body }: z.infer<typeof PresenceSetInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getAll({ session }: z.infer<typeof PresenceSessionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    get({ session, chatId }: z.infer<typeof PresenceChatInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    subscribe({ session, chatId }: z.infer<typeof PresenceChatInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
