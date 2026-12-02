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
exports.SendTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const send_zod_1 = require("./send.zod");
const FileNote = 'Use file.url for remote HTTP/HTTPS URLs. ' +
    'For local file paths (e.g. /tmp/file.ext) - upload it to S3 or other remote server first, or read the file, encode it as base64, and pass it via file.data instead.';
class SendTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async sendText(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendText',
            data: data,
        });
    }
    async sendImage(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendImage',
            data: data,
        });
    }
    async sendFile(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendFile',
            data: data,
        });
    }
    async sendVoice(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendVoice',
            data: data,
        });
    }
    async sendVideo(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendVideo',
            data: data,
        });
    }
    async sendSticker(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendSticker',
            data: data,
        });
    }
    async sendLinkCustomPreview(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/send/link-custom-preview',
            data: data,
        });
    }
    async sendButtons(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendButtons',
            data: data,
        });
    }
    async sendList(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendList',
            data: data,
        });
    }
    async sendSeen(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendSeen',
            data: data,
        });
    }
    async sendPoll(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendPoll',
            data: data,
        });
    }
    async sendPollVote(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendPollVote',
            data: data,
        });
    }
    async sendLocation(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendLocation',
            data: data,
        });
    }
    async sendContactVcard(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sendContactVcard',
            data: data,
        });
    }
    async sendButtonsReply(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/send/buttons/reply',
            data: data,
        });
    }
    async forwardMessage(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/forwardMessage',
            data: data,
        });
    }
    async startTyping(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/startTyping',
            data: data,
        });
    }
    async stopTyping(data) {
        return this.textRequest({
            method: 'POST',
            url: '/api/stopTyping',
            data: data,
        });
    }
    async setReaction(data) {
        return this.textRequest({
            method: 'PUT',
            url: '/api/reaction',
            data: data,
        });
    }
    async setStar(data) {
        return this.textRequest({
            method: 'PUT',
            url: '/api/star',
            data: data,
        });
    }
    async sendEvent(_a) {
        var { session, chatId, reply_to } = _a, event = __rest(_a, ["session", "chatId", "reply_to"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/events`,
            data: { chatId: chatId, reply_to: reply_to, event: event },
        });
    }
    async newMessageId({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/new-message-id`,
        });
    }
}
exports.SendTools = SendTools;
__decorate([
    (0, tool_1.Tool)('send-text', {
        title: 'Send a text message',
        description: 'Send a text message to a number. ' +
            'Always call start-typing first, wait a few seconds, call stop-typing, then send the message.',
        inputSchema: send_zod_1.SendTextInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendText", null);
__decorate([
    (0, tool_1.Tool)('send-image', {
        title: 'Send an image',
        description: 'Send an image to a chat. ' + FileNote,
        inputSchema: send_zod_1.SendImageInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendImage", null);
__decorate([
    (0, tool_1.Tool)('send-file', {
        title: 'Send a file',
        description: 'Send a file (document) to a chat. ' + FileNote,
        inputSchema: send_zod_1.SendFileInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendFile", null);
__decorate([
    (0, tool_1.Tool)('send-voice', {
        title: 'Send a voice message',
        description: 'Send a voice message to a chat. ' + FileNote,
        inputSchema: send_zod_1.SendVoiceInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendVoice", null);
__decorate([
    (0, tool_1.Tool)('send-video', {
        title: 'Send a video',
        description: 'Send a video to a chat. ' + FileNote,
        inputSchema: send_zod_1.SendVideoInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendVideo", null);
__decorate([
    (0, tool_1.Tool)('send-sticker', {
        title: 'Send a sticker',
        description: 'Send a sticker to a chat. The file must already be in WebP format. ' +
            FileNote,
        inputSchema: send_zod_1.SendStickerInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendSticker", null);
__decorate([
    (0, tool_1.Tool)('send-link-custom-preview', {
        title: 'Send a text message with a custom link preview',
        description: 'Send a text message with a custom link preview (title, description, image)',
        inputSchema: send_zod_1.SendLinkCustomPreviewInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendLinkCustomPreview", null);
__decorate([
    (0, tool_1.Tool)('send-buttons', {
        title: 'Send a buttons message',
        description: 'Send an interactive buttons message',
        inputSchema: send_zod_1.SendButtonsInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendButtons", null);
__decorate([
    (0, tool_1.Tool)('send-list', {
        title: 'Send a list message',
        description: 'Send an interactive list message with sections and rows',
        inputSchema: send_zod_1.SendListInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendList", null);
__decorate([
    (0, tool_1.Tool)('send-seen', {
        title: 'Mark messages as seen',
        description: 'Mark one or more messages as seen (read)',
        inputSchema: send_zod_1.SendSeenInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendSeen", null);
__decorate([
    (0, tool_1.Tool)('send-poll', {
        title: 'Send a poll',
        description: 'Send a poll message with options',
        inputSchema: send_zod_1.SendPollInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendPoll", null);
__decorate([
    (0, tool_1.Tool)('send-poll-vote', {
        title: 'Vote on a poll',
        description: 'Cast vote(s) on an existing poll message',
        inputSchema: send_zod_1.SendPollVoteInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendPollVote", null);
__decorate([
    (0, tool_1.Tool)('send-location', {
        title: 'Send a location',
        description: 'Send a location with latitude, longitude, and title',
        inputSchema: send_zod_1.SendLocationInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendLocation", null);
__decorate([
    (0, tool_1.Tool)('send-contact-vcard', {
        title: 'Send a contact vCard',
        description: 'Send one or more contacts as a vCard',
        inputSchema: send_zod_1.SendContactVcardInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendContactVcard", null);
__decorate([
    (0, tool_1.Tool)('send-buttons-reply', {
        title: 'Reply to a buttons message',
        description: 'Send a reply to an interactive buttons message',
        inputSchema: send_zod_1.SendButtonsReplyInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendButtonsReply", null);
__decorate([
    (0, tool_1.Tool)('forward-message', {
        title: 'Forward a message',
        description: 'Forward an existing message to a chat',
        inputSchema: send_zod_1.ForwardMessageInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "forwardMessage", null);
__decorate([
    (0, tool_1.Tool)('start-typing', {
        title: 'Start typing indicator',
        description: 'Show a typing indicator in a chat (runs until stop-typing is called)',
        inputSchema: send_zod_1.TypingInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "startTyping", null);
__decorate([
    (0, tool_1.Tool)('stop-typing', {
        title: 'Stop typing indicator',
        description: 'Stop the typing indicator in a chat',
        inputSchema: send_zod_1.TypingInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "stopTyping", null);
__decorate([
    (0, tool_1.Tool)('set-reaction', {
        title: 'React to a message',
        description: 'React to a message with an emoji. Send empty string to remove reaction',
        inputSchema: send_zod_1.SetReactionInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "setReaction", null);
__decorate([
    (0, tool_1.Tool)('set-star', {
        title: 'Star or unstar a message',
        description: 'Star or unstar a message',
        inputSchema: send_zod_1.SetStarInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "setStar", null);
__decorate([
    (0, tool_1.Tool)('send-event-message', {
        title: 'Send an event message',
        description: 'Send an event/appointment message to a chat',
        inputSchema: send_zod_1.SendEventInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "sendEvent", null);
__decorate([
    (0, tool_1.Tool)('new-message-id', {
        title: 'Generate a new message ID',
        description: 'Generate a new unique message ID for use in send requests',
        inputSchema: send_zod_1.NewMessageIdInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SendTools.prototype, "newMessageId", null);
//# sourceMappingURL=send.tools.js.map