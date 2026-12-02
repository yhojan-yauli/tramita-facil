import { WhatsappConfigService } from '@waha/config.service';
export declare class MediaPsqlStorageConfig {
    private config;
    filesUri: string;
    constructor(config: WhatsappConfigService);
    get databaseUrl(): string;
    get filesURL(): string;
}
