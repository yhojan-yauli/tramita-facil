import { S3Client } from '@aws-sdk/client-s3';
import { StreamableFile } from '@nestjs/common';
import { MediaS3StorageConfig } from '@waha/core/media/s3/MediaS3StorageConfig';
export declare class S3ProxyController {
    private s3client;
    private readonly enabled;
    constructor(s3client: S3Client, s3config: MediaS3StorageConfig);
    get(bucket: string, parts: string[]): Promise<StreamableFile>;
    private getS3Stream;
    private getS3Filename;
}
