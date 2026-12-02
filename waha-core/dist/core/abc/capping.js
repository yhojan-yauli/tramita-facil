"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseMessageCapping = parseMessageCapping;
const sessions_dto_1 = require("../../structures/sessions.dto");
const timehelper_1 = require("../../utils/timehelper");
function parseCappingTimestamp(value) {
    if (!value) {
        return null;
    }
    const parsed = parseInt(value, 10);
    return Number.isNaN(parsed) ? null : (0, timehelper_1.EnsureSeconds)(parsed);
}
function parseMessageCapping(data) {
    var _a, _b, _c;
    const cappingStatus = ((_a = data === null || data === void 0 ? void 0 : data.capping_status) !== null && _a !== void 0 ? _a : sessions_dto_1.MessageCappingStatus.NONE);
    return {
        cappingStatus: cappingStatus,
        totalQuota: typeof (data === null || data === void 0 ? void 0 : data.total_quota) === 'number' ? data.total_quota : -1,
        usedQuota: typeof (data === null || data === void 0 ? void 0 : data.used_quota) === 'number' ? data.used_quota : 0,
        cycleStart: parseCappingTimestamp(data === null || data === void 0 ? void 0 : data.cycle_start_timestamp),
        cycleEnd: parseCappingTimestamp(data === null || data === void 0 ? void 0 : data.cycle_end_timestamp),
        mvStatus: (_b = data === null || data === void 0 ? void 0 : data.mv_status) !== null && _b !== void 0 ? _b : null,
        oteStatus: (_c = data === null || data === void 0 ? void 0 : data.ote_status) !== null && _c !== void 0 ? _c : null,
    };
}
//# sourceMappingURL=capping.js.map