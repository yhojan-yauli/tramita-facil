"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookPlugin = exports.WebhookPluginConfig = void 0;
const manager_abc_1 = require("../../core/abc/manager.abc");
const session_plugin_1 = require("../../core/abc/session.plugin");
const WebhookPlugin_sender_1 = require("./WebhookPlugin.sender");
const enums_dto_1 = require("../../structures/enums.dto");
const events_1 = require("../../utils/events");
class WebhookPluginConfig {
}
exports.WebhookPluginConfig = WebhookPluginConfig;
class WebhookPlugin extends session_plugin_1.SessionPlugin {
    constructor() {
        super(...arguments);
        this.eventUnmask = new events_1.EventWildUnmask(enums_dto_1.WAHAEvents, enums_dto_1.WAHAEventsWild);
    }
    attach() {
        for (const webhookConfig of this.webhooks()) {
            this.configure(webhookConfig);
        }
    }
    webhooks() {
        var _a, _b;
        const webhooks = [];
        webhooks.push(...((_b = (_a = this.session.sessionConfig) === null || _a === void 0 ? void 0 : _a.webhooks) !== null && _b !== void 0 ? _b : []));
        if (this.config.webhooks) {
            webhooks.push(this.config.webhooks);
        }
        return webhooks;
    }
    getSuitableEvents(events) {
        const result = this.eventUnmask.unmask(events);
        if (result.unknown.length > 0) {
            this.logger.warn(`Ignoring unknown webhook events: ${result.unknown.join(', ')}`);
        }
        return result.events;
    }
    configure(webhook) {
        if (!webhook || !webhook.url || webhook.events.length === 0) {
            return;
        }
        const url = webhook.url;
        this.logger.info(`Configuring webhooks for ${url}...`);
        const events = this.getSuitableEvents(webhook.events);
        const sender = new WebhookPlugin_sender_1.WebhookSender(this.logger, webhook);
        for (const event of events) {
            const obs$ = this.session.getEventObservable(event);
            obs$.subscribe((payload) => {
                setImmediate(() => {
                    const data = (0, manager_abc_1.populateSessionInfo)(event, this.session)(payload);
                    sender.send(data);
                });
            });
            this.logger.debug(`Event '${event}' is enabled for url: ${url}`);
        }
        this.logger.info(`Webhooks were configured for ${url}.`);
    }
}
exports.WebhookPlugin = WebhookPlugin;
//# sourceMappingURL=WebhookPlugin.js.map