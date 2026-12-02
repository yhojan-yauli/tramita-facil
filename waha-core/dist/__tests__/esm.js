"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireModule = requireModule;
function requireModule(name) {
    const nodeProcess = process;
    const nodeModule = nodeProcess.getBuiltinModule('module');
    return nodeModule.createRequire(__filename)(name);
}
//# sourceMappingURL=esm.js.map