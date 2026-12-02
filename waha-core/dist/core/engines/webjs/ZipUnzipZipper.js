"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZipUnzipZipper = void 0;
const child_process_1 = require("child_process");
const fs = require("fs");
const path = require("path");
const util_1 = require("util");
const execFile = (0, util_1.promisify)(child_process_1.execFile);
class ZipUnzipZipper {
    async compress(dirPath, archivePath) {
        const archiveFullPath = path.resolve(archivePath);
        const dirFullPath = path.resolve(dirPath);
        const opts = {
            cwd: dirFullPath,
        };
        await execFile('zip', ['-rq1', archiveFullPath, '.'], opts);
        return;
    }
    async uncompress(archivePath, dirPath) {
        const archiveFullPath = path.resolve(archivePath);
        const dirFullPath = path.resolve(dirPath);
        fs.mkdirSync(dirFullPath, { recursive: true });
        await execFile('unzip', ['-q', archiveFullPath, '-d', dirFullPath]);
        return;
    }
}
exports.ZipUnzipZipper = ZipUnzipZipper;
//# sourceMappingURL=ZipUnzipZipper.js.map