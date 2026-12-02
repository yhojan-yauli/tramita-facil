"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const migrations_001_init_cache_1 = require("../storage/migrations_001_init_cache");
const migration = (0, migrations_001_init_cache_1.migrations_001_init_cache)({
    table: 'app_phone_numbers_cache',
    index: 'phone',
});
exports.up = migration.up;
exports.down = migration.down;
//# sourceMappingURL=001_init_app.js.map