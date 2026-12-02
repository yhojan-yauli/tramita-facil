import { WebhookPluginsProvider } from '@waha/modules/waha-webhook/webhook.plugins';
import { SessionPluginsService } from '@waha/plugins/SessionPluginsService';
export declare class WebhookModule {
    constructor(sessionPlugins: SessionPluginsService, provider: WebhookPluginsProvider);
}
