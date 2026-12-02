"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqlAuthMigrations = exports.SqlAuthSchema = void 0;
const Schema_1 = require("../../../../storage/Schema");
exports.SqlAuthSchema = new Schema_1.Schema('auth', [new Schema_1.Field('id', 'TEXT'), new Schema_1.Field('data', 'TEXT')], [new Schema_1.Index('auth_id_index', ['id'])]);
exports.SqlAuthMigrations = [
    'CREATE TABLE IF NOT EXISTS auth (id TEXT PRIMARY KEY, data TEXT)',
    'CREATE UNIQUE INDEX IF NOT EXISTS auth_id_index ON auth (id)',
];
//# sourceMappingURL=schemas.js.map