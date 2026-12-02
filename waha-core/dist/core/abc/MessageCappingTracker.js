"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageCappingTracker = void 0;
const lodash = require("lodash");
const rxjs_1 = require("rxjs");
class MessageCappingTracker {
    constructor(logger) {
        this.logger = logger;
        this.capping = null;
        this.changes = new rxjs_1.Subject();
    }
    get value() {
        return this.capping;
    }
    get changes$() {
        return this.changes;
    }
    update(capping) {
        if (lodash.isEqual(this.capping, capping)) {
            return;
        }
        this.apply(capping);
    }
    apply(capping) {
        this.capping = capping;
        this.logger.info({ messageCapping: capping }, 'Message capping updated');
        this.changes.next(capping);
    }
}
exports.MessageCappingTracker = MessageCappingTracker;
//# sourceMappingURL=MessageCappingTracker.js.map