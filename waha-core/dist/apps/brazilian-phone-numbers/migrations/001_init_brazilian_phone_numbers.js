"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const migrations_001_init_cache_1 = require("../../phone-numbers/storage/migrations_001_init_cache");
const migration = (0, migrations_001_init_cache_1.migrations_001_init_cache)({
    table: 'app_brazilian_phone_numbers_cache',
    index: 'brphone',
});
exports.up = migration.up;
exports.down = migration.down;
//# sourceMappingURL=001_init_brazilian_phone_numbers.js.map