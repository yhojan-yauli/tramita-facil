"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlFileRepository = void 0;
const fs_1 = require("fs");
const promises_1 = require("fs/promises");
const promises_2 = require("stream/promises");
const stream_1 = require("stream");
const { from: copyFrom, to: copyTo } = require('pg-copy-streams');
class PgBinaryFirstColumnStream extends stream_1.Transform {
    constructor() {
        super(...arguments);
        this.state = 'signature';
        this.needed = 11;
        this.accumulator = Buffer.alloc(0);
        this.fieldBytesLeft = 0;
    }
    _transform(incoming, _enc, cb) {
        let pos = 0;
        while (pos < incoming.length) {
            if (this.state === 'done')
                break;
            if (this.state === 'field_data') {
                const take = Math.min(incoming.length - pos, this.fieldBytesLeft);
                this.push(incoming.slice(pos, pos + take));
                this.fieldBytesLeft -= take;
                pos += take;
                if (this.fieldBytesLeft === 0) {
                    this.state = 'field_count';
                    this.needed = 2;
                    this.accumulator = Buffer.alloc(0);
                }
                continue;
            }
            const take = Math.min(incoming.length - pos, this.needed - this.accumulator.length);
            this.accumulator = Buffer.concat([
                this.accumulator,
                incoming.slice(pos, pos + take),
            ]);
            pos += take;
            if (this.accumulator.length < this.needed) {
                continue;
            }
            const acc = this.accumulator;
            this.accumulator = Buffer.alloc(0);
            switch (this.state) {
                case 'signature':
                    this.state = 'flags';
                    this.needed = 4;
                    break;
                case 'flags':
                    this.state = 'ext_len';
                    this.needed = 4;
                    break;
                case 'ext_len': {
                    const extLen = acc.readUInt32BE(0);
                    if (extLen > 0) {
                        this.state = 'ext_data';
                        this.needed = extLen;
                    }
                    else {
                        this.state = 'field_count';
                        this.needed = 2;
                    }
                    break;
                }
                case 'ext_data':
                    this.state = 'field_count';
                    this.needed = 2;
                    break;
                case 'field_count': {
                    const count = acc.readInt16BE(0);
                    if (count === -1) {
                        this.state = 'done';
                    }
                    else {
                        this.state = 'field_len';
                        this.needed = 4;
                    }
                    break;
                }
                case 'field_len': {
                    const len = acc.readInt32BE(0);
                    if (len === -1) {
                        this.state = 'field_count';
                        this.needed = 2;
                    }
                    else {
                        this.state = 'field_data';
                        this.fieldBytesLeft = len;
                    }
                    break;
                }
            }
        }
        cb();
    }
    _flush(cb) {
        cb();
    }
}
class PgBinaryWriteFrameStream extends stream_1.Transform {
    constructor(fieldLen) {
        super();
        this.headerSent = false;
        this.fieldLen = fieldLen;
    }
    _transform(chunk, _enc, cb) {
        if (!this.headerSent) {
            this.push(this.buildFrameHeader());
            this.headerSent = true;
        }
        this.push(chunk);
        cb();
    }
    _flush(cb) {
        if (!this.headerSent) {
            this.push(this.buildFrameHeader());
        }
        const trailer = Buffer.alloc(2);
        trailer.writeInt16BE(-1, 0);
        this.push(trailer);
        cb();
    }
    buildFrameHeader() {
        const buf = Buffer.alloc(25);
        let offset = 0;
        buf.write('PGCOPY\n', offset, 'ascii');
        offset += 7;
        buf[offset++] = 0xff;
        buf[offset++] = 0x0d;
        buf[offset++] = 0x0a;
        buf[offset++] = 0x00;
        offset += 4;
        offset += 4;
        buf.writeInt16BE(1, offset);
        offset += 2;
        buf.writeInt32BE(this.fieldLen, offset);
        return buf;
    }
}
function Migrations(table) {
    return [
        `CREATE TABLE IF NOT EXISTS ${table}
     (
         id               SERIAL PRIMARY KEY,
         fullpath         TEXT  NOT NULL,
         content          BYTEA NOT NULL,
         created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
         last_accessed_at TIMESTAMP DEFAULT NULL,
         metadata         JSONB
     )`,
        `CREATE UNIQUE INDEX IF NOT EXISTS ${table}_fullpath_index ON ${table} (fullpath)`,
        `CREATE INDEX IF NOT EXISTS ${table}_created_at_index ON ${table} (created_at)`,
        `CREATE INDEX IF NOT EXISTS ${table}_last_accessed_at_index ON ${table} (last_accessed_at)`,
        `CREATE INDEX IF NOT EXISTS ${table}_metadata_index ON ${table} USING GIN (metadata)`,
    ];
}
class PsqlFileRepository {
    get tableName() {
        return 'files';
    }
    constructor(knex, logger) {
        this.knex = knex;
        this.logger = logger;
    }
    table() {
        return this.knex(this.tableName);
    }
    async saveFromFile(fullpath, inputPath, metadata = {}) {
        const { size } = await (0, promises_1.stat)(inputPath);
        const now = new Date().toISOString();
        const conn = await this.knex.client.acquireConnection();
        try {
            await conn.query('BEGIN');
            try {
                await conn.query('CREATE TEMP TABLE IF NOT EXISTS _waha_copy_tmp (content BYTEA) ON COMMIT DELETE ROWS');
                await conn.query('TRUNCATE _waha_copy_tmp');
                const copyStream = conn.query(copyFrom('COPY _waha_copy_tmp FROM STDIN (FORMAT BINARY)'));
                await (0, promises_2.pipeline)((0, fs_1.createReadStream)(inputPath), new PgBinaryWriteFrameStream(size), copyStream);
                await conn.query(`INSERT INTO ${this.tableName} (fullpath, content, created_at, metadata)
           SELECT $1, content, $2, $3 FROM _waha_copy_tmp
           ON CONFLICT (fullpath) DO UPDATE SET
             content     = EXCLUDED.content,
             created_at  = EXCLUDED.created_at,
             metadata    = EXCLUDED.metadata`, [fullpath, now, metadata]);
                await conn.query('COMMIT');
            }
            catch (err) {
                await conn.query('ROLLBACK').catch(() => { });
                throw err;
            }
        }
        finally {
            this.knex.client.releaseConnection(conn);
        }
    }
    async save(fullpath, content, metadata = {}) {
        const now = new Date().toISOString();
        await this.table()
            .insert({
            fullpath: fullpath,
            content: content,
            created_at: now,
            metadata: metadata,
        })
            .onConflict('fullpath')
            .merge({
            content: this.knex.raw('EXCLUDED.content'),
            created_at: this.knex.raw('EXCLUDED.created_at'),
            metadata: this.knex.raw('EXCLUDED.metadata'),
        });
    }
    async exists(fullpath) {
        const result = await this.table().where('fullpath', fullpath);
        return result.length > 0;
    }
    async delete(fullpath) {
        await this.table().where('fullpath', fullpath).del();
    }
    async fetchToFile(fullpath, outputPath) {
        const exists = await this.exists(fullpath);
        if (!exists) {
            return false;
        }
        const escaped = fullpath.replace(/'/g, "''");
        const sql = `COPY (SELECT content FROM ${this.tableName} WHERE fullpath = '${escaped}') TO STDOUT (FORMAT BINARY)`;
        const conn = await this.knex.client.acquireConnection();
        try {
            const copyStream = conn.query(copyTo(sql));
            const writeStream = (0, fs_1.createWriteStream)(outputPath);
            await (0, promises_2.pipeline)(copyStream, new PgBinaryFirstColumnStream(), writeStream);
        }
        finally {
            this.knex.client.releaseConnection(conn);
        }
        this.touch(fullpath).catch((err) => {
            this.logger.error(`Failed to update last_accessed_at: ${err}`);
        });
        return true;
    }
    async fetch(fullpath) {
        const result = await this.table().where('fullpath', fullpath);
        const data = result.length > 0 ? result[0] : null;
        if (!data) {
            return null;
        }
        data.created_at = new Date(data.created_at).getTime();
        this.touch(fullpath).catch((err) => {
            this.logger.error(`Failed to save last accessed time: ${err}`);
        });
        return data;
    }
    async init() {
        for (const migration of this.migrations())
            await this.knex.raw(migration);
    }
    async touch(fullpath) {
        const now = new Date().toISOString();
        await this.table()
            .where('fullpath', fullpath)
            .update({ last_accessed_at: now });
    }
    migrations() {
        return Migrations(this.tableName);
    }
}
exports.PsqlFileRepository = PsqlFileRepository;
//# sourceMappingURL=PsqlFileRepository.js.map