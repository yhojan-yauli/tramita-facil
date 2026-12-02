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
exports.MessageSourceCachePlugin = void 0;
const session_plugin_events_1 = require("../../core/abc/session.plugin.events");
const session_plugin_hooks_1 = require("../../core/abc/session.plugin.hooks");
const session_plugin_1 = require("../../core/abc/session.plugin");
const enums_dto_1 = require("../../structures/enums.dto");
const responses_dto_1 = require("../../structures/responses.dto");
const NodeCache = require("node-cache");
const rxjs_1 = require("rxjs");
class MessageSourceCachePlugin extends session_plugin_1.SessionPlugin {
    constructor() {
        super(...arguments);
        this.sentMessageIds = new NodeCache({
            stdTTL: 10 * 60,
        });
    }
    onSessionStatus(events$) {
        events$.subscribe({
            complete: () => {
                this.close();
            },
        });
    }
    saveSentMessageId(id) {
        if (!id) {
            return;
        }
        this.sentMessageIds.set(id, true);
    }
    getMessageSource(id) {
        if (!id) {
            return undefined;
        }
        const api = this.sentMessageIds.has(id);
        if (api) {
            return responses_dto_1.MessageSource.API;
        }
        return undefined;
    }
    close() {
        this.logger.debug('Closing sent message ids cache');
        this.sentMessageIds.flushAll();
        this.sentMessageIds.close();
    }
}
exports.MessageSourceCachePlugin = MessageSourceCachePlugin;
__decorate([
    (0, session_plugin_events_1.PluginEvent)(enums_dto_1.WAHAEvents.SESSION_STATUS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [rxjs_1.Observable]),
    __metadata("design:returntype", void 0)
], MessageSourceCachePlugin.prototype, "onSessionStatus", null);
__decorate([
    (0, session_plugin_hooks_1.PluginHook)((hooks) => hooks.message.sent),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MessageSourceCachePlugin.prototype, "saveSentMessageId", null);
__decorate([
    (0, session_plugin_hooks_1.PluginHook)((hooks) => hooks.message.source),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", String)
], MessageSourceCachePlugin.prototype, "getMessageSource", null);
//# sourceMappingURL=MessageSourceCachePlugin.js.map