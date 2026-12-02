"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlStorage = void 0;
const PsqlGroupMemberTagsRepository_1 = require("./PsqlGroupMemberTagsRepository");
const INowebStorage_1 = require("../INowebStorage");
const schemas_1 = require("../schemas");
const PsqlChatRepository_1 = require("./PsqlChatRepository");
const PsqlContactRepository_1 = require("./PsqlContactRepository");
const PsqlGroupRepository_1 = require("./PsqlGroupRepository");
const PsqLidPNRepository_1 = require("./PsqLidPNRepository");
const PsqlLabelAssociationsRepository_1 = require("./PsqlLabelAssociationsRepository");
const PsqlLabelsRepository_1 = require("./PsqlLabelsRepository");
const PsqlMessagesRepository_1 = require("./PsqlMessagesRepository");
class PsqlStorage extends INowebStorage_1.INowebStorage {
    constructor(knex) {
        super();
        this.knex = knex;
        this.lidRepository = null;
    }
    async init() {
        await this.migrate();
    }
    migrate() {
        return this.migration0001init();
    }
    async migration0001init() {
        for (const migration of schemas_1.Migrations) {
            await this.knex.raw(migration);
        }
    }
    async close() {
        return this.knex.destroy();
    }
    getContactsRepository() {
        return new PsqlContactRepository_1.PsqlContactRepository(this.knex);
    }
    getChatRepository() {
        return new PsqlChatRepository_1.PsqlChatRepository(this.knex);
    }
    getGroupRepository() {
        return new PsqlGroupRepository_1.PsqlGroupRepository(this.knex);
    }
    getMessagesRepository() {
        return new PsqlMessagesRepository_1.PsqlMessagesRepository(this.knex, this.getLidRepository());
    }
    getLabelsRepository() {
        return new PsqlLabelsRepository_1.PsqlLabelsRepository(this.knex);
    }
    getLabelAssociationRepository() {
        return new PsqlLabelAssociationsRepository_1.PsqlLabelAssociationsRepository(this.knex);
    }
    getGroupMemberTagsRepository() {
        return new PsqlGroupMemberTagsRepository_1.PsqlGroupMemberTagsRepository(this.knex);
    }
    getLidPNRepository() {
        return this.getLidRepository();
    }
    getLidRepository() {
        if (!this.lidRepository) {
            this.lidRepository = new PsqLidPNRepository_1.PsqlLidPNRepository(this.knex);
        }
        return this.lidRepository;
    }
}
exports.PsqlStorage = PsqlStorage;
//# sourceMappingURL=PsqlStorage.js.map