"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqlMessagesMethods = void 0;
const session_noweb_core_1 = require("../../session.noweb.core");
const acks_1 = require("../../../../utils/acks");
const jids_1 = require("../../../../utils/jids");
class SqlMessagesMethods {
    constructor(repository, lidRepository) {
        this.repository = repository;
        this.lidRepository = lidRepository;
    }
    upsert(messages) {
        return this.repository.upsertMany(messages);
    }
    async getAllByJid(jid, filter, pagination, merge = true) {
        let query = this.repository.select();
        const tableName = this.repository.table;
        if (jid !== session_noweb_core_1.ALL_JID) {
            if (merge) {
                const pnJid = await this.resolvePnJid(jid);
                query = this.applyPnJidFilter(query, pnJid);
            }
            else {
                query = query.where(`${tableName}.jid`, jid);
            }
        }
        if (filter['filter.timestamp.lte'] != null) {
            query = query.where('messageTimestamp', '<=', filter['filter.timestamp.lte']);
        }
        if (filter['filter.timestamp.gte'] != null) {
            query = query.where('messageTimestamp', '>=', filter['filter.timestamp.gte']);
        }
        const dataColumn = `${this.repository.table}.data`;
        if (filter['filter.fromMe'] != null) {
            const [sql, value] = this.repository.filterJson(dataColumn, 'key.fromMe', filter['filter.fromMe']);
            query = query.whereRaw(sql, [value]);
        }
        if (filter['filter.ack'] != null) {
            const status = (0, acks_1.AckToStatus)(filter['filter.ack']);
            const [sql, value] = this.repository.filterJson(dataColumn, 'status', status);
            query = query.whereRaw(sql, [value]);
        }
        query = this.repository.pagination(query, pagination);
        return this.repository.all(query);
    }
    async getByJidById(jid, id, merge = true) {
        if (jid === session_noweb_core_1.ALL_JID) {
            return this.repository.getBy({ id: id });
        }
        const tableName = this.repository.table;
        const baseQuery = this.repository.select().where(`${tableName}.id`, id);
        let query;
        if (merge) {
            const pnJid = await this.resolvePnJid(jid);
            query = this.applyPnJidFilter(baseQuery, pnJid);
        }
        else {
            query = baseQuery.andWhere(`${tableName}.jid`, jid);
        }
        const rows = await query.limit(1);
        if (!rows.length) {
            return null;
        }
        return this.repository.parse(rows[0]);
    }
    async updateByJidAndId(jid, id, update) {
        const entity = await this.getByJidById(jid, id);
        if (!entity) {
            return false;
        }
        Object.assign(entity, update);
        await this.repository.upsertOne(entity);
    }
    async deleteByJidByIds(jid, ids) {
        const query = `DELETE
                   FROM "${this.repository.table}"
                   WHERE jid = ?
                     AND id IN (${ids.map(() => '?').join(', ')})`;
        await this.repository.raw(query, [jid, ...ids]);
    }
    deleteAllByJid(jid) {
        return this.repository.deleteBy({ jid: jid });
    }
    applyPnJidFilter(query, pnJid) {
        const tableName = this.repository.table;
        const knex = this.repository.getKnex();
        return query.where((builder) => {
            builder
                .where(`${tableName}.jid`, pnJid)
                .orWhereIn(`${tableName}.jid`, knex.select('id').from('lid_map').where('pn', pnJid));
        });
    }
    async resolvePnJid(jid) {
        if (!(0, jids_1.isLidUser)(jid)) {
            return jid;
        }
        if (this.lidRepository) {
            const mapped = await this.lidRepository.findPNByLid(jid);
            if (mapped) {
                return mapped;
            }
        }
        const row = await this.repository
            .getKnex()
            .select('pn')
            .from('lid_map')
            .where('id', jid)
            .first();
        return (row === null || row === void 0 ? void 0 : row.pn) || jid;
    }
}
exports.SqlMessagesMethods = SqlMessagesMethods;
//# sourceMappingURL=SqlMessagesMethods.js.map