import type { Transport } from '@modelcontextprotocol/sdk/shared/transport.js';
import { McpController } from '@waha/apps/mcp/decorators/controller';
export declare class WMcpServer {
    private readonly mcp;
    constructor(controllers: McpController[]);
    connect(transport: Transport): Promise<void>;
    close(): Promise<void>;
}
