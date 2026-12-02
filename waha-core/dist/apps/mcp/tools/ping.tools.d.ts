import { McpController } from '@waha/apps/mcp/decorators/controller';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
export declare class PingTools extends McpController {
    constructor(api: WAHASelf);
    ping(): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
