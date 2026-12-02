"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fromWppCallback = fromWppCallback;
const rxjs_1 = require("rxjs");
function fromWppCallback(event, fn) {
    return new rxjs_1.Observable((subscriber) => {
        const { dispose } = fn((...args) => {
            const data = args.length === 1 ? args[0] : args;
            subscriber.next({ event: event, data: data });
        });
        return () => dispose();
    });
}
//# sourceMappingURL=fromWppCallback.js.map