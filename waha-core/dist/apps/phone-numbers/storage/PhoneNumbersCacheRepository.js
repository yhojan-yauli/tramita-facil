"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneNumbersCacheRepository = void 0;
class PhoneNumbersCacheRepository {
    constructor(knex, appPk, ttlMs) {
        this.knex = knex;
        this.appPk = appPk;
        this.ttlMs = ttlMs;
    }
    get tableName() {
        return this.constructor.tableName;
    }
    ttlCutoff() {
        return new Date(Date.now() - this.ttlMs);
    }
    async get(key) {
        const row = await this.knex(this.tableName)
            .where({
            app_pk: this.appPk,
            key: key,
        })
            .where('resolved_at', '>=', this.ttlCutoff())
            .first();
        if (!row) {
            return null;
        }
        return {
            key: row.key,
            chatId: row.chat_id,
            verified: Boolean(row.verified),
            resolvedAt: new Date(row.resolved_at),
        };
    }
    async setMany(keys, chatId, verified, resolvedAt) {
        const rows = keys.map((key) => ({
            app_pk: this.appPk,
            key: key,
            chat_id: chatId,
            verified: verified,
            resolved_at: resolvedAt,
        }));
        await this.knex(this.tableName)
            .insert(rows)
            .onConflict(['app_pk', 'key'])
            .merge();
    }
    async list(limit, offset) {
        const rows = await this.knex(this.tableName)
            .where({ app_pk: this.appPk })
            .orderBy('id', 'asc')
            .limit(limit)
            .offset(offset);
        return rows.map((row) => ({
            id: row.id,
            key: row.key,
            chatId: row.chat_id,
            verified: Boolean(row.verified),
            resolvedAt: new Date(row.resolved_at),
        }));
    }
    async purge(olderThan) {
        const query = this.knex(this.tableName).where({ app_pk: this.appPk });
        if (olderThan) {
            query.where('resolved_at', '<', olderThan);
        }
        return await query.delete();
    }
    async stats() {
        var _a, _b;
        const row = await this.knex(this.tableName)
            .where({ app_pk: this.appPk })
            .count({ total: '*' })
            .first();
        const verifiedRow = await this.knex(this.tableName)
            .where({
            app_pk: this.appPk,
            verified: true,
        })
            .count({ verified: '*' })
            .first();
        return {
            total: Number((_a = row === null || row === void 0 ? void 0 : row.total) !== null && _a !== void 0 ? _a : 0),
            verified: Number((_b = verifiedRow === null || verifiedRow === void 0 ? void 0 : verifiedRow.verified) !== null && _b !== void 0 ? _b : 0),
        };
    }
}
exports.PhoneNumbersCacheRepository = PhoneNumbersCacheRepository;
PhoneNumbersCacheRepository.tableName = 'app_phone_numbers_cache';
//# sourceMappingURL=PhoneNumbersCacheRepository.js.map