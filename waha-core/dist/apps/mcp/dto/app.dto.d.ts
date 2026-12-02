import { App } from '@waha/apps/app_sdk/dto/app.dto';
import { McpAppConfig } from '@waha/apps/mcp/dto/config.dto';
export declare class McpAppDto extends App<McpAppConfig> {
    config: McpAppConfig;
}
