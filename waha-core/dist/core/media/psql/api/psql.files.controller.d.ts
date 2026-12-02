import { StreamableFile } from '@nestjs/common';
import { MediaPsqlStorageFactory } from '@waha/core/media/psql/MediaPsqlStorageFactory';
import { PinoLogger } from 'nestjs-pino';
import * as NodeCache from 'node-cache';
export declare class PsqlFilesController {
    private factory;
    private logger;
    storages: NodeCache;
    constructor(factory: MediaPsqlStorageFactory, logger: PinoLogger);
    private getStorage;
    get(session: string, parts: string[]): Promise<StreamableFile>;
    delete(session: string, parts: string[]): Promise<void>;
    private getFilename;
}
