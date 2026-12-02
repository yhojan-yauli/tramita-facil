import { IMediaStorage, MediaData, MediaStorageData } from '@waha/core/media/IMediaStorage';
import { PsqlFileRepository } from '@waha/core/storage/psql/PsqlFileRepository';
import Knex from 'knex';
import { Logger } from 'pino';
declare class MediaFileRepository extends PsqlFileRepository {
    get tableName(): string;
}
export declare class MediaPsqlStorage implements IMediaStorage {
    private knex;
    private baseUrl;
    private logger;
    repository: MediaFileRepository;
    constructor(knex: Knex.Knex, baseUrl: string, logger: Logger);
    init(): Promise<void>;
    private getFilepath;
    save(buffer: Buffer, data: MediaData): Promise<boolean>;
    exists(data: MediaData): Promise<boolean>;
    fetch(filepath: string): Promise<import("@waha/core/storage/psql/PsqlFileRepository").FileData>;
    remove(filepath: string): Promise<void>;
    getStorageData(data: MediaData): Promise<MediaStorageData>;
    purge(): Promise<void>;
    close(): Promise<void>;
}
export {};
