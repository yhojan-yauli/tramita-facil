import { OnApplicationShutdown } from '@nestjs/common';
import { EngineConfigService } from '@waha/core/config/EngineConfigService';
import { MediaStorageFactory } from '@waha/core/media/MediaStorageFactory';
import { MediaPsqlStorage } from '@waha/core/media/psql/MediaPsqlStorage';
import { MediaPsqlStorageConfig } from '@waha/core/media/psql/MediaPsqlStorageConfig';
import { Logger } from 'pino';
export declare class MediaPsqlStorageFactory implements MediaStorageFactory, OnApplicationShutdown {
    private engineConfigService;
    private readonly store;
    private readonly filesURL;
    constructor(psqlConfig: MediaPsqlStorageConfig, engineConfigService: EngineConfigService);
    build(name: string, logger: Logger, init?: boolean): Promise<MediaPsqlStorage>;
    onApplicationShutdown(signal?: string): Promise<void>;
}
