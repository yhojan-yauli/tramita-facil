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
exports.WebhookPluginsProvider = void 0;
const common_1 = require("@nestjs/common");
const webhook_config_1 = require("./webhook.config");
const WebhookPlugin_1 = require("./WebhookPlugin");
let WebhookPluginsProvider = class WebhookPluginsProvider {
    constructor(globalWebhook) {
        this.globalWebhook = globalWebhook;
    }
    plugins(session) {
        return [WebhookPlugin_1.WebhookPlugin.with({ webhooks: this.globalWebhook.config }, null)];
    }
};
exports.WebhookPluginsProvider = WebhookPluginsProvider;
exports.WebhookPluginsProvider = WebhookPluginsProvider = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [webhook_config_1.GlobalWebhookConfig])
], WebhookPluginsProvider);
//# sourceMappingURL=webhook.plugins.js.map