import { Document } from 'bson';
import Knex from 'knex';
import { MongoClient } from 'mongodb';
import { DataStore } from '../../../core/abc/DataStore';
export declare class MongoStore extends DataStore {
    private mongo;
    private namespace;
    private sessionNamespace;
    constructor(mongo: MongoClient, namespace: string, sessionNamespace: string);
    protected getMainDbName(): string;
    protected getSessionDbName(name: string): string;
    getMainDb(): import("mongodb").Db;
    getSessionDb(name: string): import("mongodb").Db;
    command(command: Document): Promise<Document>;
    init(sessionName?: string): Promise<void>;
    close(): Promise<void>;
    getWAHADatabase(): Knex.Knex;
}
