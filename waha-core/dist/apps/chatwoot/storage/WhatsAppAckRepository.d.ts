import { Knex } from 'knex';
export declare class WhatsAppAckRepository {
    private readonly knex;
    private readonly appPk;
    static tableName: string;
    constructor(knex: Knex, appPk: number);
    get tableName(): string;
    record(messageId: string, ack: number, timestamp: Date): Promise<void>;
    minimumAck(messageIds: string[]): Promise<number | null>;
    deleteOlderThan(date: Date): Promise<number>;
    deleteAll(): Promise<number>;
}
