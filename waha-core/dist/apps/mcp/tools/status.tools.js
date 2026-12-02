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
exports.StatusTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const status_zod_1 = require("./status.zod");
const FileNote = 'Use file.url for remote HTTP/HTTPS URLs. ' +
    'For local file paths - encode as base64 and pass via file.data instead.';
class StatusTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async sendText(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/status/text`,
            data: body,
        });
    }
    async sendImage(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/status/image`,
            data: body,
        });
    }
    async sendVoice(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/status/voice`,
            data: body,
        });
    }
    async sendVideo(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/status/video`,
            data: body,
        });
    }
    async delete(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/status/delete`,
            data: body,
        });
    }
    async newMessageId({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/status/new-message-id`,
        });
    }
}
exports.StatusTools = StatusTools;
__decorate([
    (0, tool_1.Tool)('status-send-text', {
        title: 'Send text status',
        description: 'Post a text WhatsApp status update',
        inputSchema: status_zod_1.TextStatusInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StatusTools.prototype, "sendText", null);
__decorate([
    (0, tool_1.Tool)('status-send-image', {
        title: 'Send image status',
        description: 'Post an image WhatsApp status update. ' + FileNote,
        inputSchema: status_zod_1.ImageStatusInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StatusTools.prototype, "sendImage", null);
__decorate([
    (0, tool_1.Tool)('status-send-voice', {
        title: 'Send voice status',
        description: 'Post a voice WhatsApp status update. ' + FileNote,
        inputSchema: status_zod_1.VoiceStatusInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StatusTools.prototype, "sendVoice", null);
__decorate([
    (0, tool_1.Tool)('status-send-video', {
        title: 'Send video status',
        description: 'Post a video WhatsApp status update. ' + FileNote,
        inputSchema: status_zod_1.VideoStatusInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StatusTools.prototype, "sendVideo", null);
__decorate([
    (0, tool_1.Tool)('status-delete', {
        title: 'Delete status',
        description: 'Delete a posted WhatsApp status update',
        inputSchema: status_zod_1.DeleteStatusInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StatusTools.prototype, "delete", null);
__decorate([
    (0, tool_1.Tool)('status-new-message-id', {
        title: 'Generate status message ID',
        description: 'Generate a new message ID to use when sending a status update',
        inputSchema: status_zod_1.StatusSessionInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StatusTools.prototype, "newMessageId", null);
//# sourceMappingURL=status.tools.js.map