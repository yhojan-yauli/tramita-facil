import { SessionPlugin } from '@waha/core/abc/session.plugin';
import { WebhookConfig } from '@waha/structures/webhooks.config.dto';
export declare class WebhookPluginConfig {
    webhooks: WebhookConfig | null;
}
export declare class WebhookPlugin extends SessionPlugin<WebhookPluginConfig> {
    private eventUnmask;
    attach(): void;
    private webhooks;
    private getSuitableEvents;
    private configure;
}
