"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TapType = void 0;
exports.PluginHook = PluginHook;
exports.RegisterPluginHooks = RegisterPluginHooks;
const tapable_1 = require("tapable");
var TapType;
(function (TapType) {
    TapType["Auto"] = "auto";
    TapType["Sync"] = "sync";
    TapType["Promise"] = "promise";
})(TapType || (exports.TapType = TapType = {}));
const HOOK_TAPS = Symbol('PluginHookTaps');
function getOwnHookTaps(ctor) {
    if (!Object.prototype.hasOwnProperty.call(ctor, HOOK_TAPS)) {
        ctor[HOOK_TAPS] = [];
    }
    return ctor[HOOK_TAPS];
}
function collectHookTaps(ctor) {
    const taps = [];
    let current = ctor;
    while (current) {
        if (Object.prototype.hasOwnProperty.call(current, HOOK_TAPS)) {
            taps.push(...current[HOOK_TAPS]);
        }
        current = Object.getPrototypeOf(current);
    }
    return taps;
}
const SYNC_HOOK_CLASSES = [
    tapable_1.SyncHook,
    tapable_1.SyncBailHook,
    tapable_1.SyncLoopHook,
    tapable_1.SyncWaterfallHook,
];
function isSyncHook(hook) {
    return SYNC_HOOK_CLASSES.includes(hook.constructor);
}
function useSyncTap(type, hook) {
    if (type === TapType.Sync) {
        return true;
    }
    if (type === TapType.Promise) {
        return false;
    }
    return isSyncHook(hook);
}
function PluginHook(selector, options) {
    return function (target, propertyKey, descriptor) {
        getOwnHookTaps(target.constructor).push({
            selector: selector,
            propertyKey: propertyKey,
            options: options,
        });
    };
}
function RegisterPluginHooks(plugin) {
    var _a;
    for (const meta of collectHookTaps(plugin.constructor)) {
        const hook = meta.selector(plugin.session.hooks);
        const _b = (_a = meta.options) !== null && _a !== void 0 ? _a : {}, { type } = _b, tapOptions = __rest(_b, ["type"]);
        const options = Object.assign({ name: plugin.constructor.name }, tapOptions);
        const method = plugin[meta.propertyKey].bind(plugin);
        if (useSyncTap(type !== null && type !== void 0 ? type : TapType.Auto, hook)) {
            hook.tap(options, method);
        }
        else {
            hook.tapPromise(options, async (...args) => method(...args));
        }
    }
}
//# sourceMappingURL=session.plugin.hooks.js.map