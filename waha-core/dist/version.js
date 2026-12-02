"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEngineName = exports.IsChrome = exports.VERSION = exports.WAHAVersion = void 0;
exports.getWAHAVersion = getWAHAVersion;
exports.getWorker = getWorker;
const config_1 = require("./config");
Object.defineProperty(exports, "getEngineName", { enumerable: true, get: function () { return config_1.getEngineName; } });
const session_browser_1 = require("./core/abc/session.browser");
const enums_dto_1 = require("./structures/enums.dto");
const fs = require('fs');
var WAHAVersion;
(function (WAHAVersion) {
    WAHAVersion["PLUS"] = "PLUS";
    WAHAVersion["CORE"] = "CORE";
})(WAHAVersion || (exports.WAHAVersion = WAHAVersion = {}));
function getWAHAVersion() {
    const waha_version = process.env.WAHA_VERSION;
    if (waha_version && waha_version === WAHAVersion.CORE) {
        return WAHAVersion.CORE;
    }
    const plusExists = fs.existsSync(`${__dirname}/plus`);
    if (plusExists) {
        return WAHAVersion.PLUS;
    }
    return WAHAVersion.CORE;
}
function getWorker() {
    return { id: process.env.WAHA_WORKER_ID || null };
}
function getBrowser() {
    return (0, config_1.getEngineName)() === enums_dto_1.WAHAEngine.WEBJS ||
        (0, config_1.getEngineName)() === enums_dto_1.WAHAEngine.WPP
        ? (0, session_browser_1.getBrowserExecutablePath)()
        : null;
}
function getPlatform() {
    return `${process.platform}/${process.arch}`;
}
exports.VERSION = {
    version: '2026.10.1',
    engine: (0, config_1.getEngineName)(),
    tier: getWAHAVersion(),
    browser: getBrowser(),
    platform: getPlatform(),
    worker: getWorker(),
};
exports.IsChrome = exports.VERSION.browser
    ? (0, session_browser_1.isChromeExecutablePath)(exports.VERSION.browser)
    : false;
//# sourceMappingURL=version.js.map