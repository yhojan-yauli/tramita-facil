import { MongoStore } from '@waha/core/storage/mongo/MongoStore';
import { Logger } from 'pino';
import { WPPStore } from './WPPStore';
export declare class WPPMongoStore implements WPPStore {
    private readonly logger;
    private readonly db;
    private readonly bucket;
    constructor(store: MongoStore, sessionName: string, logger: Logger);
    sessionExists(sessionName: string): Promise<boolean>;
    load(sessionName: string): Promise<Buffer | null>;
    save(sessionName: string, data: Buffer): Promise<void>;
    delete(sessionName: string): Promise<void>;
    private deletePrevious;
    private getFilename;
}
