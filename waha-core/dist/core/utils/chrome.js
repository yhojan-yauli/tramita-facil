"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeSingletonFiles = removeSingletonFiles;
const fs = require("fs-extra");
const fsp = require("fs/promises");
const path = require("path");
async function removeSingletonFiles(dir) {
    const exists = await fs.pathExists(dir);
    if (!exists) {
        return;
    }
    const files = await fsp.readdir(dir);
    for (const file of files) {
        if (!file.startsWith('Singleton')) {
            continue;
        }
        try {
            await fsp.rm(path.join(dir, file), { force: true });
        }
        catch (_a) {
        }
    }
}
//# sourceMappingURL=chrome.js.map