import { App } from '@waha/apps/app_sdk/dto/app.dto';
import { IAppService } from '@waha/apps/app_sdk/services/IAppService';
import { PluginOptions } from '@waha/core/abc/session.plugin';
import { McpAppConfig } from '@waha/apps/mcp/dto/config.dto';
import { SessionManager } from '@waha/core/abc/manager.abc';
import { WhatsappSession } from '@waha/core/abc/session.abc';
import { PinoLogger } from 'nestjs-pino';
export declare class McpAppService implements IAppService {
    private readonly logger;
    constructor(logger: PinoLogger);
    validate(app: App<McpAppConfig>): void;
    beforeCreated(app: App<McpAppConfig>): Promise<void>;
    afterCreated(manager: SessionManager, app: App<McpAppConfig>): Promise<void>;
    beforeEnabled(manager: SessionManager, savedApp: App<McpAppConfig>, newApp: App<McpAppConfig>): Promise<void>;
    beforeDisabled(manager: SessionManager, savedApp: App<McpAppConfig>, newApp: App<McpAppConfig>): Promise<void>;
    beforeUpdated(manager: SessionManager, savedApp: App<McpAppConfig>, newApp: App<McpAppConfig>): Promise<void>;
    beforeDeleted(manager: SessionManager, app: App<McpAppConfig>): Promise<void>;
    beforeSessionDeleted(manager: SessionManager, app: App<McpAppConfig>): Promise<void>;
    purge(manager: SessionManager, app: App<McpAppConfig>): Promise<void>;
    enrich(manager: SessionManager, app: App<McpAppConfig>): Promise<void>;
    plugins(app: App<McpAppConfig>, session: WhatsappSession): PluginOptions[];
    beforeSessionStart(app: App<McpAppConfig>, session: WhatsappSession): void;
    afterSessionStart(app: App<McpAppConfig>, session: WhatsappSession): void;
    private requireKeyExists;
    private syncKeyActions;
    private setKeyActive;
    private deleteKey;
}
