"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUniqueApp = isUniqueApp;
exports.findDuplicateUniqueApp = findDuplicateUniqueApp;
const registry_1 = require("./registry");
function isUniqueApp(name) {
    var _a;
    return ((_a = (0, registry_1.GetApp)(name)) === null || _a === void 0 ? void 0 : _a.definition.unique) === true;
}
function findDuplicateUniqueApp(apps) {
    const seen = new Set();
    for (const app of apps) {
        if (!isUniqueApp(app.app)) {
            continue;
        }
        if (seen.has(app.app)) {
            return app.app;
        }
        seen.add(app.app);
    }
    return null;
}
//# sourceMappingURL=definition.js.map