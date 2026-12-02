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
exports.PresenceTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const presence_zod_1 = require("./presence.zod");
class PresenceTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async set(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/presence`,
            data: body,
        });
    }
    async getAll({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/presence`,
        });
    }
    async get({ session, chatId }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/presence/${chatId}`,
        });
    }
    async subscribe({ session, chatId }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/presence/${chatId}/subscribe`,
        });
    }
}
exports.PresenceTools = PresenceTools;
__decorate([
    (0, tool_1.Tool)('presence-set', {
        title: 'Set presence',
        description: 'Set the session presence. Use ONLINE/OFFLINE for global scope (no chatId). ' +
            'Use TYPING/RECORDING/PAUSED with a chatId for chat-scoped presence.',
        inputSchema: presence_zod_1.PresenceSetInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PresenceTools.prototype, "set", null);
__decorate([
    (0, tool_1.Tool)('presence-get-all', {
        title: 'Get all presences',
        description: 'Get all subscribed presence information for a session',
        inputSchema: presence_zod_1.PresenceSessionInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PresenceTools.prototype, "getAll", null);
__decorate([
    (0, tool_1.Tool)('presence-get', {
        title: 'Get chat presence',
        description: 'Get presence for a chat. Subscribes automatically if not yet subscribed.',
        inputSchema: presence_zod_1.PresenceChatInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PresenceTools.prototype, "get", null);
__decorate([
    (0, tool_1.Tool)('presence-subscribe', {
        title: 'Subscribe to presence',
        description: 'Subscribe to presence events for a chat',
        inputSchema: presence_zod_1.PresenceChatInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PresenceTools.prototype, "subscribe", null);
//# sourceMappingURL=presence.tools.js.map