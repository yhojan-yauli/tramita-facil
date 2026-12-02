"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBrowserExecutablePath = getBrowserExecutablePath;
exports.isChromeExecutablePath = isChromeExecutablePath;
const fs = require("fs");
const BROWSER_PATHS = {
    darwin: [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
    ],
    win32: [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files\\Chromium\\Application\\chrome.exe',
    ],
    linux: [
        '/usr/bin/google-chrome',
        '/usr/bin/google-chrome-stable',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
    ],
};
function getBrowserExecutablePath() {
    var _a;
    const paths = (_a = BROWSER_PATHS[process.platform]) !== null && _a !== void 0 ? _a : BROWSER_PATHS['linux'];
    for (const p of paths) {
        if (fs.existsSync(p)) {
            return p;
        }
    }
    return paths[0];
}
function isChromeExecutablePath(executablePath) {
    return executablePath.toLowerCase().includes('google');
}
//# sourceMappingURL=session.browser.js.map