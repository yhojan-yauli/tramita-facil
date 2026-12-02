"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.testLogger = void 0;
exports.buildSession = buildSession;
exports.buildConfig = buildConfig;
exports.buildPlugin = buildPlugin;
exports.resolveChat = resolveChat;
exports.stubLookup = stubLookup;
const PhoneNumbersCorePlugin_1 = require("./PhoneNumbersCorePlugin");
const config_dto_1 = require("../dto/config.dto");
const session_abc_1 = require("../../../core/abc/session.abc");
const session_plugin_hooks_1 = require("../../../core/abc/session.plugin.hooks");
exports.testLogger = {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    debug: jest.fn(),
};
exports.testLogger.child = () => exports.testLogger;
const BaseSession = session_abc_1.WhatsappSession;
class TestSession extends BaseSession {
}
function buildSession() {
    return new TestSession({
        name: 'test',
        printQR: false,
        loggerBuilder: { child: () => exports.testLogger },
        sessionStore: null,
        mediaManager: null,
        sessionConfig: null,
        engineConfig: null,
        ignore: {},
        media: { events: {} },
    });
}
function buildConfig(overrides = {}) {
    const config = new config_dto_1.PhoneNumbersBaseConfig();
    config.cache = new config_dto_1.PhoneNumbersCacheConfig();
    return Object.assign(config, overrides);
}
function buildPlugin(options) {
    var _a, _b;
    const session = buildSession();
    const PluginClass = (_a = options.pluginClass) !== null && _a !== void 0 ? _a : PhoneNumbersCorePlugin_1.PhoneNumbersCorePlugin;
    const plugin = new PluginClass(session, exports.testLogger, buildConfig(options.config), {
        repository: (_b = options.repository) !== null && _b !== void 0 ? _b : null,
        rules: options.rules,
    });
    (0, session_plugin_hooks_1.RegisterPluginHooks)(plugin);
    return { session: session, plugin: plugin };
}
function resolveChat(session, wid, method = 'sendText') {
    return session.hooks.wid.chat.promise(wid, method);
}
function stubLookup(session, answer) {
    session.checkNumberStatus = jest.fn(async () => answer);
}
//# sourceMappingURL=testing.js.map