"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.migrations_001_init_cache = migrations_001_init_cache;
function migrations_001_init_cache(names) {
    return {
        up: function (knex) {
            return knex.schema
                .createTable(names.table, function (table) {
                table.increments('id');
                table.integer('app_pk');
                table
                    .foreign('app_pk')
                    .references('pk')
                    .inTable('apps')
                    .onDelete('CASCADE');
                table.string('key', 32);
                table.string('chat_id', 64);
                table.boolean('verified');
                table.datetime('resolved_at');
            })
                .table(names.table, function (table) {
                table.unique(['app_pk', 'key'], {
                    indexName: `${names.index}_app_key_unique`,
                });
                table.index(['app_pk'], `${names.index}_app_idx`);
                table.index(['app_pk', 'resolved_at'], `${names.index}_app_resolved_idx`);
            });
        },
        down: function (knex) {
            return knex.schema.dropTable(names.table);
        },
    };
}
//# sourceMappingURL=migrations_001_init_cache.js.map