import { OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { WebhookConfig } from '@waha/structures/webhooks.config.dto';
export declare class GlobalWebhookConfig implements OnApplicationBootstrap {
    private configService;
    protected _config: WebhookConfig | null;
    constructor(configService: ConfigService);
    onApplicationBootstrap(): void;
    private getUrl;
    private getEvents;
    private getHmac;
    private getRetries;
    private getCustomHeaders;
    get config(): WebhookConfig;
    validateConfig(): string | null;
    private getEnv;
    private formatErrors;
    private parseWebhookConfig;
}
