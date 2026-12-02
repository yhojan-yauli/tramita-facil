import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { McpController } from '@waha/apps/mcp/decorators/controller';
export declare const TOOLS_KEY: unique symbol;
export type ToolConfig = Parameters<McpServer['registerTool']>[1];
export interface ToolDef {
    name: string;
    config: ToolConfig;
    method: string;
}
export declare function Tool(name: string, config: ToolConfig): (target: object, propertyKey: string) => void;
export declare function getTools(controller: McpController): ToolDef[];
