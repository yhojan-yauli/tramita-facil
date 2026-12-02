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
exports.ChatTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const responses_1 = require("../responses");
const chats_zod_1 = require("./chats.zod");
function FetchMediaContent(key) {
    if (key) {
        return {
            type: 'text',
            text: `To fetch media use "X-Api-Key: ${key}" HTTP header. ` +
                `To open it in a browser add "?x-api-key=${key}" to the query params. ` +
                `This is a media-only API key: it can ONLY download files for this session — ` +
                `it cannot read messages, send, or control the session.`,
        };
    }
    return {
        type: 'text',
        text: `To fetch media, use your existing WAHA API key in the "X-Api-Key" HTTP header ` +
            `(or append "?x-api-key=YOUR_API_KEY" to open it in a browser).`,
    };
}
class ChatTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async list(_a) {
        var { session } = _a, pagination = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/chats`,
            params: pagination,
        });
    }
    async overview(_a) {
        var { session } = _a, params = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/chats/overview`,
            params: params,
        });
    }
    async overviewPost(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/chats/overview`,
            data: body,
        });
    }
    async deleteChat({ session, chatId }) {
        return this.textRequest({
            method: 'DELETE',
            url: `/api/${session}/chats/${chatId}`,
        });
    }
    async getPicture({ session, chatId, refresh, }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/chats/${chatId}/picture`,
            params: { refresh: refresh },
        });
    }
    async getMessages(_a) {
        var _b;
        var { session, chatId, _data } = _a, query = __rest(_a, ["session", "chatId", "_data"]);
        const response = await this.request({
            method: 'GET',
            url: `/api/${session}/chats/${chatId}/messages`,
            params: Object.assign(Object.assign({}, query), { downloadMediaMimetypes: (_b = query.downloadMediaMimetypes) === null || _b === void 0 ? void 0 : _b.join(',') }),
        });
        let messages = response.data;
        if (!_data && Array.isArray(messages)) {
            messages = messages.map((msg) => {
                const result = Object.assign({}, msg);
                delete result._data;
                if (result.replyTo) {
                    result.replyTo = Object.assign({}, result.replyTo);
                    delete result.replyTo._data;
                }
                return result;
            });
        }
        const responseText = typeof messages === 'string' ? messages : JSON.stringify(messages);
        const result = (0, responses_1.TextMcpResponse)(JSON.stringify({ status: response.status, response: responseText }));
        if (query.downloadMedia) {
            const mediaKey = await this.mediaApiKey(session);
            result.content.push(FetchMediaContent(mediaKey));
        }
        return result;
    }
    async readMessages(_a) {
        var { session, chatId } = _a, query = __rest(_a, ["session", "chatId"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/chats/${chatId}/messages/read`,
            params: query,
        });
    }
    async getMessage(_a) {
        var _b;
        var { session, chatId, messageId } = _a, query = __rest(_a, ["session", "chatId", "messageId"]);
        const result = await this.textRequest({
            method: 'GET',
            url: `/api/${session}/chats/${chatId}/messages/${messageId}`,
            params: Object.assign(Object.assign({}, query), { downloadMediaMimetypes: (_b = query.downloadMediaMimetypes) === null || _b === void 0 ? void 0 : _b.join(',') }),
        });
        if (query.downloadMedia) {
            const mediaKey = await this.mediaApiKey(session);
            result.content.push(FetchMediaContent(mediaKey));
        }
        return result;
    }
    async pinMessage({ session, chatId, messageId, duration, }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/chats/${chatId}/messages/${messageId}/pin`,
            data: { duration: duration },
        });
    }
    async unpinMessage({ session, chatId, messageId, }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/chats/${chatId}/messages/${messageId}/unpin`,
        });
    }
    async clearMessages({ session, chatId }) {
        return this.textRequest({
            method: 'DELETE',
            url: `/api/${session}/chats/${chatId}/messages`,
        });
    }
    async deleteMessage({ session, chatId, messageId, }) {
        return this.textRequest({
            method: 'DELETE',
            url: `/api/${session}/chats/${chatId}/messages/${messageId}`,
        });
    }
    async editMessage(_a) {
        var { session, chatId, messageId } = _a, body = __rest(_a, ["session", "chatId", "messageId"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/chats/${chatId}/messages/${messageId}`,
            data: body,
        });
    }
    async archiveChat({ session, chatId }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/chats/${chatId}/archive`,
        });
    }
    async unarchiveChat({ session, chatId }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/chats/${chatId}/unarchive`,
        });
    }
    async unreadChat({ session, chatId }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/chats/${chatId}/unread`,
        });
    }
}
exports.ChatTools = ChatTools;
__decorate([
    (0, tool_1.Tool)('chats-list', {
        title: 'List chats',
        description: 'Get list of chats for a session',
        inputSchema: chats_zod_1.ChatsListInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "list", null);
__decorate([
    (0, tool_1.Tool)('chats-overview', {
        title: 'Get chats overview',
        description: 'Get chats overview with last message, name, and picture. Sorted by last message timestamp',
        inputSchema: chats_zod_1.ChatsOverviewInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "overview", null);
__decorate([
    (0, tool_1.Tool)('chats-overview-post', {
        title: 'Get chats overview (POST)',
        description: 'Get chats overview via POST body — use this instead of chats-overview when filtering by many chat ids',
        inputSchema: chats_zod_1.ChatsOverviewBodyInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "overviewPost", null);
__decorate([
    (0, tool_1.Tool)('chats-delete', {
        title: 'Delete chat',
        description: 'Delete a chat',
        inputSchema: chats_zod_1.ChatInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "deleteChat", null);
__decorate([
    (0, tool_1.Tool)('chats-get-picture', {
        title: 'Get chat picture',
        description: 'Get the profile picture URL for a chat',
        inputSchema: chats_zod_1.ChatPictureInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "getPicture", null);
__decorate([
    (0, tool_1.Tool)('chats-get-messages', {
        title: 'Get chat messages',
        description: 'Get messages in a chat. ' +
            'To retrieve all messages, paginate by incrementing the offset by limit until the returned array is empty or shorter than the limit. ' +
            'To fetch media for a specific message, use chats-get-message with that message id and downloadMedia=true instead of fetching it here. ' +
            'Use downloadMediaMimetypes to download only media with the given mimetypes (prefix match).',
        inputSchema: chats_zod_1.ChatMessagesInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "getMessages", null);
__decorate([
    (0, tool_1.Tool)('chats-read-messages', {
        title: 'Read chat messages',
        description: 'Mark messages as read in a chat',
        inputSchema: chats_zod_1.ReadChatMessagesInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "readMessages", null);
__decorate([
    (0, tool_1.Tool)('chats-get-message', {
        title: 'Get message by ID',
        description: 'Get a specific message by its ID',
        inputSchema: chats_zod_1.ChatMessageInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "getMessage", null);
__decorate([
    (0, tool_1.Tool)('chats-pin-message', {
        title: 'Pin message',
        description: 'Pin a message in a chat',
        inputSchema: chats_zod_1.PinMessageInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "pinMessage", null);
__decorate([
    (0, tool_1.Tool)('chats-unpin-message', {
        title: 'Unpin message',
        description: 'Unpin a message in a chat',
        inputSchema: chats_zod_1.UnpinMessageInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "unpinMessage", null);
__decorate([
    (0, tool_1.Tool)('chats-clear-messages', {
        title: 'Clear chat messages',
        description: 'Delete all messages from a chat',
        inputSchema: chats_zod_1.ChatInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "clearMessages", null);
__decorate([
    (0, tool_1.Tool)('chats-delete-message', {
        title: 'Delete message',
        description: 'Delete a specific message from a chat',
        inputSchema: chats_zod_1.DeleteMessageInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "deleteMessage", null);
__decorate([
    (0, tool_1.Tool)('chats-edit-message', {
        title: 'Edit message',
        description: 'Edit the text of a sent message',
        inputSchema: chats_zod_1.EditMessageInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "editMessage", null);
__decorate([
    (0, tool_1.Tool)('chats-archive', {
        title: 'Archive chat',
        description: 'Archive a chat',
        inputSchema: chats_zod_1.ChatInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "archiveChat", null);
__decorate([
    (0, tool_1.Tool)('chats-unarchive', {
        title: 'Unarchive chat',
        description: 'Unarchive a chat',
        inputSchema: chats_zod_1.ChatInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "unarchiveChat", null);
__decorate([
    (0, tool_1.Tool)('chats-unread', {
        title: 'Mark chat as unread',
        description: 'Mark a chat as unread',
        inputSchema: chats_zod_1.ChatInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "unreadChat", null);
//# sourceMappingURL=chats.tools.js.map