import { Schema } from '@waha/core/storage/Schema';
import { PaginationParams } from '@waha/structures/pagination.dto';
import { Collection, Db } from 'mongodb';
export declare class MongoRepository<Entity> {
    private UPSERT_BATCH_SIZE;
    protected collection: Collection<any>;
    private readonly metadata;
    private readonly columns;
    static replace(data: any): any;
    static revive(row: any): any;
    constructor(db: Db, schema: Schema, metadata?: Map<string, (entity: Entity) => any> | null);
    getAll(pagination?: PaginationParams): Promise<any[]>;
    getCount(): Promise<number>;
    getAllBy(filters: any): Promise<any[]>;
    getAllByIds(ids: string[]): Promise<Entity[]>;
    getEntitiesByIds(ids: string[]): Promise<Map<string, Entity | null>>;
    protected getBy(filters: any): Promise<any>;
    private dump;
    save(entity: Entity): Promise<void>;
    getById(id: string): Promise<Entity | null>;
    upsertOne(entity: Entity): Promise<void>;
    upsertMany(entities: Entity[]): Promise<void>;
    private upsertBatch;
    protected deleteBy(filters: any): Promise<void>;
    deleteAll(): Promise<void>;
    deleteById(id: string): Promise<void>;
    protected pagination(query: any, pagination?: PaginationParams): any;
}
