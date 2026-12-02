"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrimString = TrimString;
exports.TrimStrings = TrimStrings;
function TrimString({ value }) {
    if (typeof value === 'string') {
        return value.trim();
    }
    return value;
}
function TrimStrings({ value }) {
    if (Array.isArray(value)) {
        return value.map((item) => TrimString({ value: item }));
    }
    return value;
}
//# sourceMappingURL=TrimString.js.map