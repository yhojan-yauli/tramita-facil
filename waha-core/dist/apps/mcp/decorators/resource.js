"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RESOURCE_TEMPLATES_KEY = exports.RESOURCES_KEY = void 0;
exports.Resource = Resource;
exports.ResourceTemplate = ResourceTemplate;
exports.getResources = getResources;
exports.getResourceTemplates = getResourceTemplates;
exports.RESOURCES_KEY = Symbol('waha:mcp:resources');
exports.RESOURCE_TEMPLATES_KEY = Symbol('waha:mcp:resource-templates');
function Resource(name, uri, config = {}) {
    return (target, propertyKey) => {
        var _a;
        const defs = (_a = target[exports.RESOURCES_KEY]) !== null && _a !== void 0 ? _a : [];
        defs.push({ name, uri, config, method: propertyKey });
        target[exports.RESOURCES_KEY] = defs;
    };
}
function ResourceTemplate(name, uriTemplate, config = {}) {
    return (target, propertyKey) => {
        var _a;
        const defs = (_a = target[exports.RESOURCE_TEMPLATES_KEY]) !== null && _a !== void 0 ? _a : [];
        defs.push({ name, uriTemplate, config, method: propertyKey });
        target[exports.RESOURCE_TEMPLATES_KEY] = defs;
    };
}
function getResources(controller) {
    var _a;
    return (_a = controller[exports.RESOURCES_KEY]) !== null && _a !== void 0 ? _a : [];
}
function getResourceTemplates(controller) {
    var _a;
    return (_a = controller[exports.RESOURCE_TEMPLATES_KEY]) !== null && _a !== void 0 ? _a : [];
}
//# sourceMappingURL=resource.js.map