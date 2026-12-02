import { App } from '@waha/apps/app_sdk/dto/app.dto';
import { DataStore } from '@waha/core/abc/DataStore';
import { SessionManager } from '@waha/core/abc/manager.abc';
import { WhatsappSession } from '@waha/core/abc/session.abc';
import { PluginOptions } from '@waha/core/abc/session.plugin';
export interface IAppService {
    validate(app: App): void;
    beforeCreated(app: App): Promise<void>;
    afterCreated(manager: SessionManager, app: App): Promise<void>;
    beforeEnabled(manager: SessionManager, savedApp: App, newApp: App): Promise<void>;
    beforeDisabled(manager: SessionManager, savedApp: App, newApp: App): Promise<void>;
    beforeUpdated(manager: SessionManager, savedApp: App, newApp: App): Promise<void>;
    beforeDeleted(manager: SessionManager, app: App): Promise<void>;
    purge(manager: SessionManager, app: App): Promise<void>;
    beforeSessionDeleted(manager: SessionManager, app: App): Promise<void>;
    enrich(manager: SessionManager, app: App): Promise<void>;
    plugins(app: App, session: WhatsappSession, store?: DataStore): PluginOptions[];
    beforeSessionStart(app: App, session: WhatsappSession): void;
    afterSessionStart(app: App, session: WhatsappSession): void;
}
