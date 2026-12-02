"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TOOLS_KEY = void 0;
exports.Tool = Tool;
exports.getTools = getTools;
exports.TOOLS_KEY = Symbol('waha:mcp:tools');
function Tool(name, config) {
    return (target, propertyKey) => {
        var _a;
        const defs = (_a = target[exports.TOOLS_KEY]) !== null && _a !== void 0 ? _a : [];
        defs.push({ name, config, method: propertyKey });
        target[exports.TOOLS_KEY] = defs;
    };
}
function getTools(controller) {
    var _a;
    return (_a = controller[exports.TOOLS_KEY]) !== null && _a !== void 0 ? _a : [];
}
//# sourceMappingURL=tool.js.map