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
exports.MaintainOnlineStatusPlugin = exports.MaintainOnlineStatusPluginConfig = void 0;
const session_plugin_events_1 = require("../../core/abc/session.plugin.events");
const session_plugin_hooks_1 = require("../../core/abc/session.plugin.hooks");
const session_plugin_1 = require("../../core/abc/session.plugin");
const enums_dto_1 = require("../../structures/enums.dto");
const sessions_dto_1 = require("../../structures/sessions.dto");
const lodash = require("lodash");
const rxjs_1 = require("rxjs");
class MaintainOnlineStatusPluginConfig {
}
exports.MaintainOnlineStatusPluginConfig = MaintainOnlineStatusPluginConfig;
class MaintainOnlineStatusPlugin extends session_plugin_1.SessionPlugin {
    attachActivityTimestamp(info) {
        var _a;
        return lodash.merge(info, {
            timestamps: {
                activity: (_a = this.getLastOnlineTimestamp()) !== null && _a !== void 0 ? _a : null,
            },
        });
    }
    onSessionStatus(events$) {
        events$.subscribe({
            next: (body) => {
                if (body.status !== enums_dto_1.WAHASessionStatus.WORKING) {
                    this.cleanupPresenceTimeout();
                }
            },
            complete: () => {
                this.cleanupPresenceTimeout();
            },
        });
    }
    getLastOnlineTimestamp() {
        return this.lastOnlineTimestamp;
    }
    async maintainPresenceOnline() {
        if (this.session.status !== enums_dto_1.WAHASessionStatus.WORKING) {
            return;
        }
        this.lastOnlineTimestamp = Date.now();
        if (this.session.presence !== enums_dto_1.WAHAPresenceStatus.ONLINE) {
            try {
                this.session.presence = enums_dto_1.WAHAPresenceStatus.ONLINE;
                await this.session.setPresence(enums_dto_1.WAHAPresenceStatus.ONLINE);
                this.logger.debug('Set presence to ONLINE due to activity');
            }
            catch (error) {
                this.logger.debug(error, 'Failed to set presence ONLINE');
                return;
            }
        }
        this.cleanupPresenceTimeout();
        this.offlineTimeout = setTimeout(async () => {
            try {
                const working = this.session.status === enums_dto_1.WAHASessionStatus.WORKING;
                const online = this.session.presence === enums_dto_1.WAHAPresenceStatus.ONLINE;
                if (!working || !online) {
                    return;
                }
                await this.session.setPresence(enums_dto_1.WAHAPresenceStatus.OFFLINE);
                this.logger.debug('Auto-set presence to OFFLINE after time without activity');
            }
            catch (error) {
                this.session.presence = enums_dto_1.WAHAPresenceStatus.OFFLINE;
                this.logger.debug(error, 'Failed to set presence OFFLINE');
            }
            this.cleanupPresenceTimeout();
        }, this.config.duration);
    }
    cleanupPresenceTimeout() {
        clearTimeout(this.offlineTimeout);
        this.offlineTimeout = null;
    }
}
exports.MaintainOnlineStatusPlugin = MaintainOnlineStatusPlugin;
__decorate([
    (0, session_plugin_hooks_1.PluginHook)((hooks) => hooks.session.info),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sessions_dto_1.SessionInfo]),
    __metadata("design:returntype", sessions_dto_1.SessionInfo)
], MaintainOnlineStatusPlugin.prototype, "attachActivityTimestamp", null);
__decorate([
    (0, session_plugin_events_1.PluginEvent)(enums_dto_1.WAHAEvents.SESSION_STATUS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [rxjs_1.Observable]),
    __metadata("design:returntype", void 0)
], MaintainOnlineStatusPlugin.prototype, "onSessionStatus", null);
__decorate([
    (0, session_plugin_hooks_1.PluginHook)((hooks) => hooks.activity),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MaintainOnlineStatusPlugin.prototype, "maintainPresenceOnline", null);
//# sourceMappingURL=MaintainOnlineStatusPlugin.js.map