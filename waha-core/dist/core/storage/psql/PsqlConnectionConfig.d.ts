export interface PsqlConnectionConfig {
    host: string;
    port: number;
    user: string;
    password: string;
    database: string;
    application_name?: string;
    ssl: boolean | {
        rejectUnauthorized: boolean;
    };
}
export declare function parsePsql(url: string): PsqlConnectionConfig;
export declare function changeDatabasePsql(config: PsqlConnectionConfig, name: string): {
    password: string;
    database: string;
    host: string;
    port: number;
    user: string;
    application_name?: string;
    ssl: boolean | {
        rejectUnauthorized: boolean;
    };
};
export declare function addSuffix(config: PsqlConnectionConfig, suffix: string): void;
export declare function stringifyPsql(config: PsqlConnectionConfig): string;
