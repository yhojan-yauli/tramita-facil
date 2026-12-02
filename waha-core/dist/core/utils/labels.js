"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findLabelByName = findLabelByName;
const lodash = require("lodash");
function findLabelByName(labels, name) {
    const wanted = name.trim().toLocaleLowerCase();
    return lodash.find(labels, (label) => { var _a; return ((_a = label.name) === null || _a === void 0 ? void 0 : _a.trim().toLocaleLowerCase()) === wanted; });
}
//# sourceMappingURL=labels.js.map