import { Knex } from 'knex';
export interface PhoneNumbersCacheEntry {
    key: string;
    chatId: string;
    verified: boolean;
    resolvedAt: Date;
}
export interface PhoneNumbersCacheRow extends PhoneNumbersCacheEntry {
    id: number;
}
export interface PhoneNumbersCacheStats {
    total: number;
    verified: number;
}
export declare class PhoneNumbersCacheRepository {
    private readonly knex;
    private readonly appPk;
    private readonly ttlMs;
    static tableName: string;
    constructor(knex: Knex, appPk: number, ttlMs: number);
    get tableName(): string;
    private ttlCutoff;
    get(key: string): Promise<PhoneNumbersCacheEntry | null>;
    setMany(keys: string[], chatId: string, verified: boolean, resolvedAt: Date): Promise<void>;
    list(limit: number, offset: number): Promise<PhoneNumbersCacheRow[]>;
    purge(olderThan?: Date): Promise<number>;
    stats(): Promise<PhoneNumbersCacheStats>;
}
