"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhatsAppAckRepository = void 0;
class WhatsAppAckRepository {
    constructor(knex, appPk) {
        this.knex = knex;
        this.appPk = appPk;
    }
    get tableName() {
        return WhatsAppAckRepository.tableName;
    }
    async record(messageId, ack, timestamp) {
        const key = { app_pk: this.appPk, message_id: messageId };
        await this.knex(this.tableName)
            .insert(Object.assign(Object.assign({}, key), { ack: ack, timestamp: timestamp }))
            .onConflict(['app_pk', 'message_id'])
            .ignore();
        await this.knex(this.tableName)
            .where(key)
            .where('ack', '<', ack)
            .update({ ack: ack });
    }
    async minimumAck(messageIds) {
        if (messageIds.length === 0) {
            return null;
        }
        const rows = await this.knex(this.tableName)
            .where({ app_pk: this.appPk })
            .whereIn('message_id', messageIds)
            .select('ack');
        if (rows.length !== messageIds.length) {
            return null;
        }
        return Math.min(...rows.map((row) => row.ack));
    }
    async deleteOlderThan(date) {
        return this.knex(this.tableName)
            .where('app_pk', this.appPk)
            .andWhere('timestamp', '<', date)
            .del();
    }
    async deleteAll() {
        return this.knex(this.tableName).where({ app_pk: this.appPk }).delete();
    }
}
exports.WhatsAppAckRepository = WhatsAppAckRepository;
WhatsAppAckRepository.tableName = 'app_chatwoot_whatsapp_acks';
//# sourceMappingURL=WhatsAppAckRepository.js.map