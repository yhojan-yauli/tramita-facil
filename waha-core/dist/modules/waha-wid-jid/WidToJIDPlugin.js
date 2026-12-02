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
exports.WidToJIDPlugin = void 0;
const session_hooks_1 = require("../../core/abc/session.hooks");
const session_plugin_hooks_1 = require("../../core/abc/session.plugin.hooks");
const session_plugin_1 = require("../../core/abc/session.plugin");
const jids_1 = require("../../core/utils/jids");
class WidToJIDPlugin extends session_plugin_1.SessionPlugin {
    toJID(wid) {
        return (0, jids_1.normalizeJid)((0, jids_1.toJID)(wid));
    }
}
exports.WidToJIDPlugin = WidToJIDPlugin;
__decorate([
    (0, session_plugin_hooks_1.PluginHook)((hooks) => hooks.wid.chat, { stage: session_hooks_1.Stage.LAST }),
    (0, session_plugin_hooks_1.PluginHook)((hooks) => hooks.wid.mention, { stage: session_hooks_1.Stage.LAST }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", String)
], WidToJIDPlugin.prototype, "toJID", null);
//# sourceMappingURL=WidToJIDPlugin.js.map