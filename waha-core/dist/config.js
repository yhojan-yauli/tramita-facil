"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEngineName = getEngineName;
exports.getNamespace = getNamespace;
exports.getSessionNamespace = getSessionNamespace;
const enums_dto_1 = require("./structures/enums.dto");
function getEngineName() {
    return process.env.WHATSAPP_DEFAULT_ENGINE || enums_dto_1.WAHAEngine.WEBJS;
}
function getNamespace() {
    return (process.env.WAHA_NAMESPACE || getEngineName()).toLowerCase();
}
function getSessionNamespace() {
    return (process.env.WAHA_SESSION_NAMESPACE || getEngineName()).toLowerCase();
}
//# sourceMappingURL=config.js.map