import type { WhatsappSession } from '@waha/core/abc/session.abc';
import { PluginOptions } from '@waha/core/abc/session.plugin';
import { SessionPluginsProvider } from '@waha/plugins/SessionPluginsService';
import { MaintainOnlineStatusConfigService } from '@waha/modules/waha-maintain-online-status/maintain-online-status.config';
export declare class MaintainOnlineStatusPluginsProvider implements SessionPluginsProvider {
    private config;
    constructor(config: MaintainOnlineStatusConfigService);
    plugins(session: WhatsappSession): PluginOptions[];
}
