"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionPlugin = void 0;
class SessionPlugin {
    constructor(session, logger, config, deps) {
        this.session = session;
        this.logger = logger;
        this.config = config;
        this.deps = deps;
    }
    attach() { }
    static with(config, deps) {
        return { plugin: this, config: config, deps: deps };
    }
}
exports.SessionPlugin = SessionPlugin;
//# sourceMappingURL=session.plugin.js.map