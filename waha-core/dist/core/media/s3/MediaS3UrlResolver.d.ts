import { S3Client } from '@aws-sdk/client-s3';
import { WhatsappConfigService } from '@waha/config.service';
export interface S3Object {
    bucket: string;
    key: string;
}
export declare abstract class MediaS3UrlResolver {
    abstract resolve(file: S3Object): Promise<string>;
}
export declare class S3Url extends MediaS3UrlResolver {
    private client;
    PRESIGN_EXPIRES: number;
    constructor(client: S3Client);
    resolve(file: S3Object): Promise<string>;
}
export declare class S3ProxyUrl extends MediaS3UrlResolver {
    private config;
    private url;
    private readonly prefix;
    constructor(config: WhatsappConfigService);
    resolve(file: S3Object): Promise<string>;
}
