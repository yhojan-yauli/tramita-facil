"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const knex_1 = require("knex");
const initApps = require('../../app_sdk/migrations/001_init_apps');
const phoneNumbers = require('../migrations/001_init_app');
const argentine = require('../../argentine-phone-numbers/migrations/001_init_app');
const mexican = require('../../mexican-phone-numbers/migrations/001_init_app');
const brazilian = require('../../brazilian-phone-numbers/migrations/001_init_brazilian_phone_numbers');
describe('migrations_001_init_cache', () => {
    let db;
    beforeEach(async () => {
        db = (0, knex_1.default)({
            client: 'sqlite3',
            connection: { filename: ':memory:' },
            useNullAsDefault: true,
        });
        await initApps.up(db);
    });
    afterEach(async () => {
        await db.destroy();
    });
    it('every phone numbers app gets its own table', async () => {
        await phoneNumbers.up(db);
        await argentine.up(db);
        await mexican.up(db);
        await brazilian.up(db);
        expect(await db.schema.hasTable('app_phone_numbers_cache')).toBe(true);
        expect(await db.schema.hasTable('app_argentine_phone_numbers_cache')).toBe(true);
        expect(await db.schema.hasTable('app_brazilian_phone_numbers_cache')).toBe(true);
        await brazilian.down(db);
        expect(await db.schema.hasTable('app_brazilian_phone_numbers_cache')).toBe(false);
        expect(await db.schema.hasTable('app_phone_numbers_cache')).toBe(true);
    });
});
//# sourceMappingURL=migrations_001_init_cache.test.js.map