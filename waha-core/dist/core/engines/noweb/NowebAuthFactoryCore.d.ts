import { DataStore } from '@waha/core/abc/DataStore';
import { LocalStore } from '@waha/core/storage/LocalStore';
import { PsqlStore } from '@waha/core/storage/psql/PsqlStore';
export declare class NowebAuthFactoryCore {
    buildAuth(store: DataStore, name: string): Promise<{
        state: {
            creds: any;
            keys: {
                get: (type: any, ids: any) => Promise<{}>;
                set: (data: any) => Promise<void>;
            };
        };
        saveCreds: () => any;
        close: () => Promise<void>;
    }> | Promise<{
        state: import("@adiwajshing/baileys").AuthenticationState;
        saveCreds: () => Promise<void>;
        close: () => Promise<void>;
    }>;
    private buildMongoAuth;
    buildPsql(store: PsqlStore, name: string): Promise<{
        state: {
            creds: any;
            keys: {
                get: (type: any, ids: any) => Promise<{}>;
                set: (data: any) => Promise<void>;
            };
        };
        saveCreds: () => any;
        close: () => Promise<void>;
    }>;
    protected buildLocalAuth(store: LocalStore, name: string): Promise<{
        state: import("@adiwajshing/baileys").AuthenticationState;
        saveCreds: () => Promise<void>;
        close: () => Promise<void>;
    }>;
    private makeCredsJsonValid;
}
