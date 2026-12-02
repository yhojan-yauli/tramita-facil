"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseGowsReachoutTimelock = parseGowsReachoutTimelock;
const sessions_dto_1 = require("../../../structures/sessions.dto");
const timehelper_1 = require("../../../utils/timehelper");
function parseGowsReachoutTimelock(data) {
    var _a;
    let timeEnforcementEnds = null;
    if (data === null || data === void 0 ? void 0 : data.time_enforcement_ends) {
        const parsed = parseInt(data.time_enforcement_ends, 10);
        timeEnforcementEnds = Number.isNaN(parsed) ? null : (0, timehelper_1.EnsureSeconds)(parsed);
    }
    const enforcementType = (_a = data === null || data === void 0 ? void 0 : data.enforcement_type) !== null && _a !== void 0 ? _a : sessions_dto_1.ReachoutTimelockEnforcementType.DEFAULT;
    return {
        enforcementType: enforcementType,
        isActive: (data === null || data === void 0 ? void 0 : data.is_active) === true,
        timeEnforcementEnds: timeEnforcementEnds,
    };
}
//# sourceMappingURL=reachouttimelock.js.map