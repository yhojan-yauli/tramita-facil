import { Db } from 'mongodb';
export declare class NoWebMongoDbAuth {
    private collection;
    private document;
    private creds;
    private db;
    private lock;
    constructor(db: Db);
    init(): Promise<void>;
    private ensureIndexes;
    private serialize;
    private deserialize;
    private loadLegacyDocument;
    private readFromLegacy;
    private writeData;
    readData(field: string): Promise<any>;
    removeData(field: string): Promise<void>;
    isMyMainSession(id: string): boolean;
    methods(): {
        state: {
            creds: any;
            keys: {
                get: (type: any, ids: any) => Promise<{}>;
                set: (data: any) => Promise<void>;
            };
        };
        saveCreds: () => Promise<void>;
        close: () => Promise<void>;
    };
}
