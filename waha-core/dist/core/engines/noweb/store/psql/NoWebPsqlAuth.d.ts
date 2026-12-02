import Knex from 'knex';
export declare class NoWebPsqlAuth {
    private knex;
    private creds;
    private repository;
    private lock;
    constructor(knex: Knex.Knex);
    init(): Promise<void>;
    methods(): {
        state: {
            creds: any;
            keys: {
                get: (type: any, ids: any) => Promise<{}>;
                set: (data: any) => Promise<void>;
            };
        };
        saveCreds: () => any;
        close: () => Promise<void>;
    };
    isMyMainSession(id: string): boolean;
}
