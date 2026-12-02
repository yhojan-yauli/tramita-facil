import { WhatsappConfigService } from '@waha/config.service';
export declare class MediaS3StorageConfig {
    private config;
    constructor(config: WhatsappConfigService);
    get region(): string;
    get accessKeyId(): string;
    get secretAccessKey(): string;
    get endpoint(): string | null;
    get bucket(): string;
    get forcePathStyle(): boolean;
    get s3ClientConfig(): {
        region: string;
        credentials: {
            accessKeyId: string;
            secretAccessKey: string;
        };
        endpoint: string;
        forcePathStyle: boolean;
    };
    get s3ProxyFiles(): boolean;
}
