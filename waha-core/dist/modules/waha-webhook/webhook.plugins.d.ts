import type { WhatsappSession } from '@waha/core/abc/session.abc';
import { PluginOptions } from '@waha/core/abc/session.plugin';
import { GlobalWebhookConfig } from '@waha/modules/waha-webhook/webhook.config';
import { SessionPluginsProvider } from '@waha/plugins/SessionPluginsService';
export declare class WebhookPluginsProvider implements SessionPluginsProvider {
    private globalWebhook;
    constructor(globalWebhook: GlobalWebhookConfig);
    plugins(session: WhatsappSession): PluginOptions[];
}
