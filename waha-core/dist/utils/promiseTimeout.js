"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LongTimeout = exports.promiseTimeout = exports.TimeoutError = void 0;
exports.sleep = sleep;
exports.waitUntil = waitUntil;
exports.setLongTimeout = setLongTimeout;
class TimeoutError extends Error {
}
exports.TimeoutError = TimeoutError;
const promiseTimeout = function (ms, promise) {
    var _a;
    (_a = promise === null || promise === void 0 ? void 0 : promise.catch) === null || _a === void 0 ? void 0 : _a.call(promise, () => undefined);
    let timer;
    return Promise.race([
        promise,
        new Promise((_, reject) => (timer = setTimeout(() => reject(new TimeoutError(`Timed out in ${ms}ms.`)), ms))),
    ]).finally(() => clearTimeout(timer));
};
exports.promiseTimeout = promiseTimeout;
async function sleep(ms) {
    if (ms == 0) {
        return;
    }
    return new Promise((resolve) => setTimeout(resolve, ms));
}
async function waitUntil(condition, everyMs, timeoutMs) {
    const startTime = Date.now();
    let result = await condition();
    while (!result && Date.now() - startTime < timeoutMs) {
        await sleep(everyMs);
        result = await condition();
    }
    return result;
}
class LongTimeout {
    constructor(callback, delayMs) {
        this.callback = callback;
        this.unrefed = false;
        this.schedule(delayMs);
    }
    schedule(delayMs) {
        var _a, _b;
        if (delayMs > LongTimeout.MAX_DELAY) {
            this.timeout = setTimeout(() => this.schedule(delayMs - LongTimeout.MAX_DELAY), LongTimeout.MAX_DELAY);
        }
        else {
            this.timeout = setTimeout(this.callback, delayMs);
        }
        if (this.unrefed) {
            (_b = (_a = this.timeout).unref) === null || _b === void 0 ? void 0 : _b.call(_a);
        }
    }
    unref() {
        var _a, _b;
        this.unrefed = true;
        (_b = (_a = this.timeout) === null || _a === void 0 ? void 0 : _a.unref) === null || _b === void 0 ? void 0 : _b.call(_a);
        return this;
    }
    clear() {
        clearTimeout(this.timeout);
    }
}
exports.LongTimeout = LongTimeout;
LongTimeout.MAX_DELAY = 2147483647;
function setLongTimeout(callback, delayMs) {
    return new LongTimeout(callback, delayMs);
}
//# sourceMappingURL=promiseTimeout.js.map