import { Knex } from 'knex';
export interface CacheDbNames {
    table: string;
    index: string;
}
export declare function migrations_001_init_cache(names: CacheDbNames): {
    up: (knex: Knex) => Knex.SchemaBuilder;
    down: (knex: Knex) => Knex.SchemaBuilder;
};
