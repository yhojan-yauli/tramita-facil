"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommaSeparatedStrings = CommaSeparatedStrings;
function CommaSeparatedStrings({ value }) {
    if (value == null) {
        return value;
    }
    const values = Array.isArray(value) ? value : [value];
    return values
        .flatMap((item) => String(item).split(','))
        .map((item) => item.trim())
        .filter(Boolean);
}
//# sourceMappingURL=CommaSeparatedStrings.js.map