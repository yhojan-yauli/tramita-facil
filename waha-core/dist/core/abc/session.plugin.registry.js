"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginRegistry = void 0;
const session_plugin_events_1 = require("./session.plugin.events");
const session_plugin_hooks_1 = require("./session.plugin.hooks");
class PluginRegistry {
    constructor(session) {
        this.session = session;
        this.entries = [];
    }
    add(options, id) {
        const PluginClass = options.plugin;
        const logger = this.session.loggerBuilder.child({
            plugin: PluginClass.name,
        });
        const plugin = new PluginClass(this.session, logger, options.config, options.deps);
        this.entries.push({ id: id !== null && id !== void 0 ? id : null, plugin: plugin });
        return plugin;
    }
    get(PluginClass, id) {
        for (const entry of this.entries) {
            if (!(entry.plugin instanceof PluginClass)) {
                continue;
            }
            if (id != null && entry.id !== id) {
                continue;
            }
            return entry.plugin;
        }
        return null;
    }
    attach() {
        for (const entry of this.entries) {
            (0, session_plugin_hooks_1.RegisterPluginHooks)(entry.plugin);
            (0, session_plugin_events_1.RegisterPluginEvents)(entry.plugin);
            entry.plugin.attach();
        }
    }
}
exports.PluginRegistry = PluginRegistry;
//# sourceMappingURL=session.plugin.registry.js.map