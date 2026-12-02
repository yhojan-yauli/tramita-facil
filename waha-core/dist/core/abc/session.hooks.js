"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionHooks = exports.Stage = void 0;
const tapable_1 = require("tapable");
exports.Stage = {
    FIRST: -100,
    LAST: 100,
};
class SessionHooks {
    constructor() {
        this.activity = new tapable_1.AsyncSeriesHook(['method'], 'activity');
        this.session = Object.freeze({
            info: new tapable_1.AsyncSeriesWaterfallHook(['info'], 'session.info'),
        });
        this.wid = Object.freeze({
            chat: new tapable_1.AsyncSeriesWaterfallHook(['wid', 'method'], 'wid.chat'),
            mention: new tapable_1.AsyncSeriesWaterfallHook(['wid', 'method'], 'wid.mention'),
        });
        this.message = Object.freeze({
            sent: new tapable_1.SyncHook(['id'], 'message.sent'),
            source: new tapable_1.AsyncSeriesBailHook(['id'], 'message.source'),
        });
    }
}
exports.SessionHooks = SessionHooks;
//# sourceMappingURL=session.hooks.js.map