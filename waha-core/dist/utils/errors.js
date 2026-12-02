"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MultipleErrors = void 0;
class MultipleErrors extends Error {
    constructor(errors) {
        const messages = errors.map((error) => { var _a; return (_a = error === null || error === void 0 ? void 0 : error.message) !== null && _a !== void 0 ? _a : String(error); });
        super(`${errors.length} errors: ${messages.join('; ')}`);
        this.errors = errors;
    }
}
exports.MultipleErrors = MultipleErrors;
//# sourceMappingURL=errors.js.map