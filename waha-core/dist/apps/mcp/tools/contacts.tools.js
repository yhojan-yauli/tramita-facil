"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const contacts_zod_1 = require("./contacts.zod");
class ContactTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async getAll(_a) {
        var { session } = _a, query = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'GET',
            url: '/api/contacts/all',
            params: Object.assign({ session: session }, query),
        });
    }
    async get({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/contacts/${id}`,
        });
    }
    async checkExists(query) {
        return this.textRequest({
            method: 'GET',
            url: '/api/contacts/check-exists',
            params: query,
        });
    }
    async getAbout({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: '/api/contacts/about',
            params: { session: session, contactId: id },
        });
    }
    async getProfilePicture(query) {
        return this.textRequest({
            method: 'GET',
            url: '/api/contacts/profile-picture',
            params: query,
        });
    }
    async block(body) {
        return this.textRequest({
            method: 'POST',
            url: '/api/contacts/block',
            data: body,
        });
    }
    async unblock(body) {
        return this.textRequest({
            method: 'POST',
            url: '/api/contacts/unblock',
            data: body,
        });
    }
    async upsert(_a) {
        var { session, chatId } = _a, body = __rest(_a, ["session", "chatId"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/contacts/${chatId}`,
            data: body,
        });
    }
}
exports.ContactTools = ContactTools;
__decorate([
    (0, tool_1.Tool)('contacts-get-all', {
        title: 'Get all contacts',
        description: 'Get all contacts for a session',
        inputSchema: contacts_zod_1.ContactsGetAllInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContactTools.prototype, "getAll", null);
__decorate([
    (0, tool_1.Tool)('contacts-get', {
        title: 'Get contact info',
        description: 'Get basic contact info. Always returns a result even if the number is not registered in WhatsApp — use contacts-check-exists to verify registration.',
        inputSchema: contacts_zod_1.ContactGetInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContactTools.prototype, "get", null);
__decorate([
    (0, tool_1.Tool)('contacts-check-exists', {
        title: 'Check if number is on WhatsApp',
        description: 'Check whether a phone number is registered in WhatsApp',
        inputSchema: contacts_zod_1.ContactCheckExistsInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContactTools.prototype, "checkExists", null);
__decorate([
    (0, tool_1.Tool)('contacts-get-about', {
        title: "Get contact's about",
        description: 'Get the contact\'s "about" / status text. Returns null if privacy settings block access.',
        inputSchema: contacts_zod_1.ContactGetInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContactTools.prototype, "getAbout", null);
__decorate([
    (0, tool_1.Tool)('contacts-get-picture', {
        title: "Get contact's profile picture",
        description: "Get the contact's profile picture URL. Returns null if privacy settings block access.",
        inputSchema: contacts_zod_1.ContactProfilePictureInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContactTools.prototype, "getProfilePicture", null);
__decorate([
    (0, tool_1.Tool)('contacts-block', {
        title: 'Block contact',
        description: 'Block a contact',
        inputSchema: contacts_zod_1.ContactRequestInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContactTools.prototype, "block", null);
__decorate([
    (0, tool_1.Tool)('contacts-unblock', {
        title: 'Unblock contact',
        description: 'Unblock a contact',
        inputSchema: contacts_zod_1.ContactRequestInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContactTools.prototype, "unblock", null);
__decorate([
    (0, tool_1.Tool)('contacts-upsert', {
        title: 'Create or update contact',
        description: 'Create or update a contact in the phone address book. May not work if multiple WhatsApp apps are installed on the same phone.',
        inputSchema: contacts_zod_1.ContactUpsertInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContactTools.prototype, "upsert", null);
//# sourceMappingURL=contacts.tools.js.map