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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CallsPlugin = void 0;
const session_plugin_1 = require("../../../core/abc/session.plugin");
const session_plugin_events_1 = require("../../../core/abc/session.plugin.events");
const enums_dto_1 = require("../../../structures/enums.dto");
const promiseTimeout_1 = require("../../../utils/promiseTimeout");
const rxjs_1 = require("rxjs");
class CallsPlugin extends session_plugin_1.SessionPlugin {
    onCallReceived(calls$) {
        calls$.subscribe((call) => {
            this.handleCall(call).catch((error) => {
                this.logger.error({ err: error, callId: call === null || call === void 0 ? void 0 : call.id }, 'Failed to handle incoming call');
            });
        });
    }
    configFor(call) {
        var _a, _b;
        return (call === null || call === void 0 ? void 0 : call.isGroup) ? (_a = this.config) === null || _a === void 0 ? void 0 : _a.group : (_b = this.config) === null || _b === void 0 ? void 0 : _b.dm;
    }
    async handleCall(call) {
        var _a, _b;
        if (!call.from) {
            this.logger.warn({ call: call === null || call === void 0 ? void 0 : call.id }, 'Incoming call has no chat id');
            return;
        }
        if (!call.id) {
            this.logger.warn({ from: call.from }, 'Incoming call has no from');
            return;
        }
        const config = this.configFor(call);
        if (!config) {
            this.logger.warn({ callId: call.id }, 'No calls config found, skipping');
            return;
        }
        const message = (config.message || '').trim();
        const shouldReject = !!config.reject;
        const shouldMessage = message.length > 0;
        if (!shouldReject && !shouldMessage) {
            this.logger.debug({ callId: call.id, chatId: call.from }, 'No actions configured for this call');
            return;
        }
        if (shouldReject) {
            const waitBeforeDeclineMs = ((_a = config.waitBeforeDecline) !== null && _a !== void 0 ? _a : 0) * 1000;
            await (0, promiseTimeout_1.sleep)(waitBeforeDeclineMs);
            await this.rejectCall(call);
        }
        if (shouldMessage) {
            const waitBeforeResponseMs = ((_b = config.waitBeforeResponse) !== null && _b !== void 0 ? _b : 0) * 1000;
            await (0, promiseTimeout_1.sleep)(waitBeforeResponseMs);
            await this.replyWithTyping(call.from, message);
        }
    }
    async rejectCall(call) {
        this.logger.debug({ from: call.from, id: call.id }, 'Rejecting incoming call');
        await this.session.rejectCall(call.from, call.id);
        this.logger.info({ from: call.from, id: call.id }, 'Call rejected');
    }
    async replyWithTyping(chatId, message) {
        this.logger.info({ chatId: chatId }, 'Sending auto-response for rejected call');
        await this.setTyping(chatId);
        await this.setPaused(chatId);
        await this.session.sendText({
            session: this.session.name,
            chatId: chatId,
            text: message,
        });
    }
    async setTyping(chatId) {
        try {
            await this.session.setPresence(enums_dto_1.WAHAPresenceStatus.TYPING, chatId);
        }
        catch (error) {
            this.logger.warn({ err: error, chatId: chatId }, 'Failed to set typing presence before reply');
            return;
        }
        await (0, promiseTimeout_1.sleep)(2000);
    }
    async setPaused(chatId) {
        try {
            await this.session.setPresence(enums_dto_1.WAHAPresenceStatus.PAUSED, chatId);
        }
        catch (error) {
            this.logger.warn({ err: error, chatId: chatId }, 'Failed to clear typing presence after reply');
        }
    }
}
exports.CallsPlugin = CallsPlugin;
__decorate([
    (0, session_plugin_events_1.PluginEvent)(enums_dto_1.WAHAEvents.CALL_RECEIVED),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [rxjs_1.Observable]),
    __metadata("design:returntype", void 0)
], CallsPlugin.prototype, "onCallReceived", null);
//# sourceMappingURL=CallsPlugin.js.map