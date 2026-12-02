import { App } from '@waha/apps/app_sdk/dto/app.dto';
import { IAppService } from '@waha/apps/app_sdk/services/IAppService';
import { PluginOptions } from '@waha/core/abc/session.plugin';
import { CallsAppConfig } from '@waha/apps/calls/dto/config.dto';
import { SessionManager } from '@waha/core/abc/manager.abc';
import { WhatsappSession } from '@waha/core/abc/session.abc';
export declare class CallsAppService implements IAppService {
    validate(app: App<CallsAppConfig>): void;
    beforeCreated(app: App<CallsAppConfig>): Promise<void>;
    beforeEnabled(manager: SessionManager, savedApp: App<CallsAppConfig>, newApp: App<CallsAppConfig>): Promise<void>;
    beforeDisabled(manager: SessionManager, savedApp: App<CallsAppConfig>, newApp: App<CallsAppConfig>): Promise<void>;
    beforeUpdated(manager: SessionManager, savedApp: App<CallsAppConfig>, newApp: App<CallsAppConfig>): Promise<void>;
    beforeDeleted(manager: SessionManager, app: App<CallsAppConfig>): Promise<void>;
    afterCreated(manager: SessionManager, app: App<CallsAppConfig>): Promise<void>;
    beforeSessionDeleted(manager: SessionManager, app: App<CallsAppConfig>): Promise<void>;
    purge(manager: SessionManager, app: App<CallsAppConfig>): Promise<void>;
    enrich(manager: SessionManager, app: App<CallsAppConfig>): Promise<void>;
    plugins(app: App<CallsAppConfig>, session: WhatsappSession): PluginOptions[];
    beforeSessionStart(app: App<CallsAppConfig>, session: WhatsappSession): void;
    afterSessionStart(app: App<CallsAppConfig>, session: WhatsappSession): void;
}
