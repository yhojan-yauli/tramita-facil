"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReachoutTimelockTracker = void 0;
const promiseTimeout_1 = require("../../utils/promiseTimeout");
const timehelper_1 = require("../../utils/timehelper");
const lodash = require("lodash");
const rxjs_1 = require("rxjs");
class ReachoutTimelockTracker {
    constructor(logger) {
        this.logger = logger;
        this.timelock = null;
        this.changes = new rxjs_1.Subject();
    }
    get value() {
        return this.timelock;
    }
    get changes$() {
        return this.changes;
    }
    update(timelock) {
        var _a;
        if (timelock && !timelock.isActive && !this.timelock) {
            return;
        }
        if (lodash.isEqual(this.timelock, timelock)) {
            return;
        }
        (_a = this.timeout) === null || _a === void 0 ? void 0 : _a.clear();
        if ((timelock === null || timelock === void 0 ? void 0 : timelock.isActive) && timelock.timeEnforcementEnds) {
            const endsAtMs = (0, timehelper_1.EnsureMilliseconds)(timelock.timeEnforcementEnds);
            const delay = Math.max(endsAtMs - Date.now(), 0);
            this.timeout = (0, promiseTimeout_1.setLongTimeout)(() => this.expire(), delay).unref();
        }
        this.apply(timelock);
    }
    stop() {
        var _a;
        (_a = this.timeout) === null || _a === void 0 ? void 0 : _a.clear();
    }
    expire() {
        var _a;
        if (!((_a = this.timelock) === null || _a === void 0 ? void 0 : _a.isActive)) {
            return;
        }
        this.apply(Object.assign(Object.assign({}, this.timelock), { isActive: false }));
    }
    apply(timelock) {
        this.timelock = timelock;
        this.logger.info({ reachoutTimelock: timelock }, 'Reachout timelock updated');
        this.changes.next(timelock);
    }
}
exports.ReachoutTimelockTracker = ReachoutTimelockTracker;
//# sourceMappingURL=ReachoutTimelockTracker.js.map