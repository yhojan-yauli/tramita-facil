import { SqlKVRepository } from '@waha/core/storage/sql/SqlKVRepository';
import { PsqlJsonQuery } from '@waha/core/storage/psql/PsqlJsonQuery';
import Knex from 'knex';
export declare class PsqlKVRepository<Entity> extends SqlKVRepository<Entity> {
    protected knex: Knex.Knex;
    protected jsonQuery: PsqlJsonQuery;
    constructor(knex: Knex.Knex);
}
