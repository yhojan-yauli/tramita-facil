"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WAHA_CLIENT_BROWSER_NAME = exports.WAHA_CLIENT_DEVICE_NAME = exports.KNEX_SQLITE_CLIENT = void 0;
let KNEX_SQLITE_CLIENT = process.env.WAHA_SQLITE_ENGINE;
exports.KNEX_SQLITE_CLIENT = KNEX_SQLITE_CLIENT;
if (KNEX_SQLITE_CLIENT != 'sqlite3' && KNEX_SQLITE_CLIENT != 'better-sqlite3') {
    exports.KNEX_SQLITE_CLIENT = KNEX_SQLITE_CLIENT = 'sqlite3';
}
exports.WAHA_CLIENT_DEVICE_NAME = process.env.WAHA_CLIENT_DEVICE_NAME || null;
exports.WAHA_CLIENT_BROWSER_NAME = process.env.WAHA_CLIENT_BROWSER_NAME || null;
//# sourceMappingURL=env.js.map