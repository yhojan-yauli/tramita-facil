"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactService = exports.NameUpdateMode = exports.AvatarUpdateMode = void 0;
exports.IsRawName = IsRawName;
exports.sanitizeName = sanitizeName;
const wa_1 = require("../../../utils/wa");
const lodash = require("lodash");
const const_1 = require("../const");
const PhoneJidNormalizer_1 = require("../../../core/utils/PhoneJidNormalizer");
var AvatarUpdateMode;
(function (AvatarUpdateMode) {
    AvatarUpdateMode[AvatarUpdateMode["IF_MISSING"] = 0] = "IF_MISSING";
    AvatarUpdateMode[AvatarUpdateMode["ALWAYS"] = 1] = "ALWAYS";
})(AvatarUpdateMode || (exports.AvatarUpdateMode = AvatarUpdateMode = {}));
var NameUpdateMode;
(function (NameUpdateMode) {
    NameUpdateMode["NO"] = "no";
    NameUpdateMode["IF_RAW"] = "if-raw";
    NameUpdateMode["ALWAYS"] = "always";
})(NameUpdateMode || (exports.NameUpdateMode = NameUpdateMode = {}));
function IsRawName(name, placeholders) {
    const current = normalizeName(name);
    if (!current) {
        return true;
    }
    for (const placeholder of placeholders) {
        if (!placeholder) {
            continue;
        }
        const value = normalizeName(placeholder);
        const bare = value.replace(/@.*$/, '').replace(/^\+/, '');
        if (current === value || current === bare || current === `+${bare}`) {
            return true;
        }
    }
    return false;
}
function normalizeName(name) {
    return name.trim().toLowerCase();
}
function sanitizeName(name) {
    const limit = 255;
    if (!name) {
        return name;
    }
    if (name.length < limit) {
        return name;
    }
    const clean = name.replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '');
    return clean.slice(0, 255).trim();
}
function SearchClauseEqualTo(key, values) {
    return {
        attribute_key: key,
        filter_operator: 'equal_to',
        values: values,
        attribute_model: 'standard',
        custom_attribute_type: '',
        query_operator: 'OR',
    };
}
class ContactService {
    constructor(config, accountAPI, inboxAPI, logger) {
        this.config = config;
        this.accountAPI = accountAPI;
        this.inboxAPI = inboxAPI;
        this.logger = logger;
    }
    async findOrCreateContact(contactInfo) {
        const chatId = contactInfo.ChatId();
        const lid = await contactInfo.LidId();
        const jid = await contactInfo.JidId();
        let contact = await this.search(chatId, lid, jid);
        if (contact) {
            await this.upsertPhoneNumber(contact, contactInfo);
            return [contact, false];
        }
        const request = await contactInfo.PublicContactCreate();
        contact = await this.create(chatId, request);
        return [contact, true];
    }
    async search(chatId, lid, jid) {
        const chatIds = lodash.uniq(lodash.compact([chatId, jid, lid]));
        if (chatIds.length == 0) {
            return null;
        }
        const payload = [
            SearchClauseEqualTo(const_1.AttributeKey.WA_CHAT_ID, chatIds),
            SearchClauseEqualTo('identifier', chatIds),
        ];
        if (jid) {
            payload.push(SearchClauseEqualTo(const_1.AttributeKey.WA_JID, [jid]));
        }
        if (lid) {
            payload.push(SearchClauseEqualTo(const_1.AttributeKey.WA_LID, [lid]));
        }
        if (jid && (0, wa_1.isJidCusFormat)(jid)) {
            const phoneNumberE164 = PhoneJidNormalizer_1.E164Parser.fromJid(jid);
            let phones = [phoneNumberE164, phoneNumberE164.replace('+', '')];
            payload.push(SearchClauseEqualTo('phone_number', phones));
        }
        delete payload[payload.length - 1].query_operator;
        const response = await this.accountAPI.contacts.filter({
            accountId: this.config.accountId,
            payload: payload,
        });
        const contacts = response.payload;
        const candidates = [];
        for (const contact of contacts) {
            const inboxes = lodash.filter(contact.contact_inboxes, {
                inbox: { id: this.config.inboxId },
            });
            if (inboxes.length == 0) {
                continue;
            }
            candidates.push({
                data: contact,
                sourceId: inboxes[0].source_id,
            });
        }
        if (candidates.length == 0) {
            return null;
        }
        const withPhone = candidates.find((candidate) => Boolean(candidate.data.phone_number));
        return withPhone !== null && withPhone !== void 0 ? withPhone : candidates[0];
    }
    async upsertPhoneNumber(contact, contactInfo) {
        if (contact.data.phone_number) {
            return;
        }
        const phoneNumberE164 = await contactInfo.PhoneNumberE164();
        if (!phoneNumberE164) {
            return;
        }
        try {
            await this.accountAPI.contacts.update({
                id: contact.data.id,
                accountId: this.config.accountId,
                data: { phone_number: phoneNumberE164 },
            });
            contact.data.phone_number = phoneNumberE164;
            this.logger.info(`Set phone_number for contact.id: ${contact.data.id}, chat.id: ${contactInfo.ChatId()}`);
        }
        catch (err) {
            this.logger.warn(`Error updating phone_number for contact.id: ${contact.data.id} - ${err}`);
        }
    }
    async upsertCustomAttributes(contact, attributes) {
        if (lodash.isEqual(attributes, contact.custom_attributes)) {
            return false;
        }
        const update = {
            custom_attributes: Object.assign(Object.assign({}, contact.custom_attributes), attributes),
        };
        await this.accountAPI.contacts.update({
            id: contact.id,
            accountId: this.config.accountId,
            data: update,
        });
        return true;
    }
    async updateName(contact, name) {
        var _a;
        name = sanitizeName(name);
        const current = (_a = contact.data.name) !== null && _a !== void 0 ? _a : '';
        if (!name || current.trim() === name.trim()) {
            return false;
        }
        try {
            await this.accountAPI.contacts.update({
                id: contact.data.id,
                accountId: this.config.accountId,
                data: { name: name },
            });
        }
        catch (err) {
            this.logger.warn(`Error updating name for contact.id: ${contact.data.id} - ${err}`);
            return false;
        }
        this.logger.info(`Renamed contact.id: ${contact.data.id}: '${current}' => '${name}'`);
        contact.data.name = name;
        return true;
    }
    async create(chatId, payload) {
        payload.name = sanitizeName(payload.name);
        const contact = await this.inboxAPI.contacts.create({
            inboxIdentifier: this.config.inboxIdentifier,
            data: payload,
        });
        this.logger.info(`Created contact for chat.id: ${chatId}, contact.id: ${contact.source_id}`);
        const response = await this.accountAPI.contacts.get({
            accountId: this.config.accountId,
            id: contact.id,
        });
        return {
            data: response.payload,
            sourceId: contact.source_id,
        };
    }
    async updateAvatar(contact, contactInfo, mode) {
        if (contact.data.thumbnail && mode == AvatarUpdateMode.IF_MISSING) {
            return false;
        }
        const chatId = contactInfo.ChatId();
        const avatarUrl = await contactInfo.AvatarUrl().catch((err) => {
            this.logger.warn(`Error getting avatar for chat.id from WhatsApp: ${chatId}`);
            this.logger.warn(err);
            return null;
        });
        if (!avatarUrl) {
            return false;
        }
        const success = await this.updateAvatarUrlSafe(contact.data.id, avatarUrl);
        return success;
    }
    updateAvatarUrlSafe(contactId, avatarUrl) {
        return this.accountAPI.contacts
            .update({
            accountId: this.config.accountId,
            id: contactId,
            data: {
                avatar_url: avatarUrl,
            },
        })
            .then(() => {
            return true;
        })
            .catch((e) => {
            this.logger.warn(`Error updating avatar_url for contact.id: ${contactId}`);
            this.logger.warn(e);
            return true;
        });
    }
}
exports.ContactService = ContactService;
//# sourceMappingURL=ContactService.js.map