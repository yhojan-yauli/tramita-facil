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
exports.ChannelTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const channels_zod_1 = require("./channels.zod");
class ChannelTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async list(_a) {
        var { session } = _a, query = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/channels`,
            params: query,
        });
    }
    async create(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/channels`,
            data: body,
        });
    }
    async delete({ session, id }) {
        return this.textRequest({
            method: 'DELETE',
            url: `/api/${session}/channels/${id}`,
        });
    }
    async get({ session, id }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/channels/${id}`,
        });
    }
    async previewMessages(_a) {
        var _b;
        var { session, id } = _a, query = __rest(_a, ["session", "id"]);
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/channels/${id}/messages/preview`,
            params: Object.assign(Object.assign({}, query), { downloadMediaMimetypes: (_b = query.downloadMediaMimetypes) === null || _b === void 0 ? void 0 : _b.join(',') }),
        });
    }
    async follow({ session, id }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/channels/${id}/follow`,
        });
    }
    async unfollow({ session, id }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/channels/${id}/unfollow`,
        });
    }
    async mute({ session, id }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/channels/${id}/mute`,
        });
    }
    async unmute({ session, id }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/channels/${id}/unmute`,
        });
    }
    async searchByView(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/channels/search/by-view`,
            data: body,
        });
    }
    async searchByText(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/channels/search/by-text`,
            data: body,
        });
    }
    async getSearchViews({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/channels/search/views`,
        });
    }
    async getSearchCountries({ session, }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/channels/search/countries`,
        });
    }
    async getSearchCategories({ session, }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/channels/search/categories`,
        });
    }
}
exports.ChannelTools = ChannelTools;
__decorate([
    (0, tool_1.Tool)('channels-list', {
        title: 'List channels',
        description: 'Get list of known WhatsApp channels for a session',
        inputSchema: channels_zod_1.ChannelsListInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "list", null);
__decorate([
    (0, tool_1.Tool)('channels-create', {
        title: 'Create channel',
        description: 'Create a new WhatsApp channel',
        inputSchema: channels_zod_1.ChannelCreateInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "create", null);
__decorate([
    (0, tool_1.Tool)('channels-delete', {
        title: 'Delete channel',
        description: 'Delete a WhatsApp channel',
        inputSchema: channels_zod_1.ChannelIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "delete", null);
__decorate([
    (0, tool_1.Tool)('channels-get', {
        title: 'Get channel info',
        description: 'Get channel information by ID (123@newsletter) or invite code/link',
        inputSchema: channels_zod_1.ChannelIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "get", null);
__decorate([
    (0, tool_1.Tool)('channels-messages-preview', {
        title: 'Preview channel messages',
        description: 'Preview recent messages from a channel by ID (123@newsletter) or invite code/link',
        inputSchema: channels_zod_1.ChannelPreviewMessagesInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "previewMessages", null);
__decorate([
    (0, tool_1.Tool)('channels-follow', {
        title: 'Follow channel',
        description: 'Follow a WhatsApp channel',
        inputSchema: channels_zod_1.ChannelIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "follow", null);
__decorate([
    (0, tool_1.Tool)('channels-unfollow', {
        title: 'Unfollow channel',
        description: 'Unfollow a WhatsApp channel',
        inputSchema: channels_zod_1.ChannelIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "unfollow", null);
__decorate([
    (0, tool_1.Tool)('channels-mute', {
        title: 'Mute channel',
        description: 'Mute notifications for a WhatsApp channel',
        inputSchema: channels_zod_1.ChannelIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "mute", null);
__decorate([
    (0, tool_1.Tool)('channels-unmute', {
        title: 'Unmute channel',
        description: 'Unmute notifications for a WhatsApp channel',
        inputSchema: channels_zod_1.ChannelIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "unmute", null);
__decorate([
    (0, tool_1.Tool)('channels-search-by-view', {
        title: 'Search channels by view',
        description: 'Search for public WhatsApp channels by view, countries, and categories',
        inputSchema: channels_zod_1.ChannelSearchByViewInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "searchByView", null);
__decorate([
    (0, tool_1.Tool)('channels-search-by-text', {
        title: 'Search channels by text',
        description: 'Search for public WhatsApp channels by text query',
        inputSchema: channels_zod_1.ChannelSearchByTextInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "searchByText", null);
__decorate([
    (0, tool_1.Tool)('channels-search-views', {
        title: 'Get channel search views',
        description: 'Get available view options for channel search (e.g. RECOMMENDED)',
        inputSchema: channels_zod_1.ChannelSearchMetaInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "getSearchViews", null);
__decorate([
    (0, tool_1.Tool)('channels-search-countries', {
        title: 'Get channel search countries',
        description: 'Get available country codes for channel search',
        inputSchema: channels_zod_1.ChannelSearchMetaInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "getSearchCountries", null);
__decorate([
    (0, tool_1.Tool)('channels-search-categories', {
        title: 'Get channel search categories',
        description: 'Get available category options for channel search',
        inputSchema: channels_zod_1.ChannelSearchMetaInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChannelTools.prototype, "getSearchCategories", null);
//# sourceMappingURL=channels.tools.js.map