"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginEvent = PluginEvent;
exports.RegisterPluginEvents = RegisterPluginEvents;
const EVENT_SUBSCRIPTIONS = Symbol('PluginEventSubscriptions');
function getOwnEventSubscriptions(ctor) {
    if (!Object.prototype.hasOwnProperty.call(ctor, EVENT_SUBSCRIPTIONS)) {
        ctor[EVENT_SUBSCRIPTIONS] = [];
    }
    return ctor[EVENT_SUBSCRIPTIONS];
}
function collectEventSubscriptions(ctor) {
    const subscriptions = [];
    let current = ctor;
    while (current) {
        if (Object.prototype.hasOwnProperty.call(current, EVENT_SUBSCRIPTIONS)) {
            subscriptions.push(...current[EVENT_SUBSCRIPTIONS]);
        }
        current = Object.getPrototypeOf(current);
    }
    return subscriptions;
}
function PluginEvent(event) {
    return function (target, propertyKey, descriptor) {
        getOwnEventSubscriptions(target.constructor).push({
            event: event,
            propertyKey: propertyKey,
        });
    };
}
function RegisterPluginEvents(plugin) {
    for (const meta of collectEventSubscriptions(plugin.constructor)) {
        const method = plugin[meta.propertyKey].bind(plugin);
        method(plugin.session.getEventObservable(meta.event));
    }
}
//# sourceMappingURL=session.plugin.events.js.map