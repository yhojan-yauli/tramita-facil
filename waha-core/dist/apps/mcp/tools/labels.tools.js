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
exports.LabelTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const labels_zod_1 = require("./labels.zod");
class LabelTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async getAll({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/labels`,
        });
    }
    async create(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/labels`,
            data: body,
        });
    }
    async update(_a) {
        var { session, labelId } = _a, body = __rest(_a, ["session", "labelId"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/labels/${labelId}`,
            data: body,
        });
    }
    async delete({ session, labelId }) {
        return this.textRequest({
            method: 'DELETE',
            url: `/api/${session}/labels/${labelId}`,
        });
    }
    async getChatLabels({ session, chatId }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/labels/chats/${chatId}`,
        });
    }
    async setChatLabels(_a) {
        var { session, chatId } = _a, body = __rest(_a, ["session", "chatId"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/labels/chats/${chatId}`,
            data: body,
        });
    }
    async getChatsByLabel({ session, labelId }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/labels/${labelId}/chats`,
        });
    }
}
exports.LabelTools = LabelTools;
__decorate([
    (0, tool_1.Tool)('labels-get-all', {
        title: 'Get all labels',
        description: 'Get all labels for a session',
        inputSchema: labels_zod_1.LabelsSessionInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LabelTools.prototype, "getAll", null);
__decorate([
    (0, tool_1.Tool)('labels-create', {
        title: 'Create label',
        description: 'Create a new label (max 20 per session)',
        inputSchema: labels_zod_1.LabelBodyInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LabelTools.prototype, "create", null);
__decorate([
    (0, tool_1.Tool)('labels-update', {
        title: 'Update label',
        description: 'Update an existing label name or color',
        inputSchema: labels_zod_1.LabelUpdateInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LabelTools.prototype, "update", null);
__decorate([
    (0, tool_1.Tool)('labels-delete', {
        title: 'Delete label',
        description: 'Delete a label',
        inputSchema: labels_zod_1.LabelIdInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LabelTools.prototype, "delete", null);
__decorate([
    (0, tool_1.Tool)('labels-get-chat-labels', {
        title: 'Get chat labels',
        description: 'Get all labels applied to a chat',
        inputSchema: labels_zod_1.LabelChatInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LabelTools.prototype, "getChatLabels", null);
__decorate([
    (0, tool_1.Tool)('labels-set-chat-labels', {
        title: 'Set chat labels',
        description: 'Replace all labels on a chat',
        inputSchema: labels_zod_1.SetChatLabelsInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LabelTools.prototype, "setChatLabels", null);
__decorate([
    (0, tool_1.Tool)('labels-get-chats-by-label', {
        title: 'Get chats by label',
        description: 'Get all chats that have a given label applied',
        inputSchema: labels_zod_1.LabelIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LabelTools.prototype, "getChatsByLabel", null);
//# sourceMappingURL=labels.tools.js.map