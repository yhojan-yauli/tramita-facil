"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckFreeDiskSpaceIndicator = void 0;
const terminus_1 = require("@nestjs/terminus");
const check_disk_space_1 = require("check-disk-space");
class CheckFreeDiskSpaceIndicator extends terminus_1.HealthIndicator {
    async check(key, options) {
        const diskSpace = await (0, check_disk_space_1.default)(options.path);
        if (diskSpace.free < options.thresholdBytes) {
            const result = super.getStatus(key, false, {
                path: options.path,
                diskPath: diskSpace.diskPath,
                free: diskSpace.free,
                threshold: options.thresholdBytes,
            });
            throw new terminus_1.HealthCheckError('Disk space is low', result);
        }
        return super.getStatus(key, true, {
            path: options.path,
            diskPath: diskSpace.diskPath,
            free: diskSpace.free,
            threshold: options.thresholdBytes,
        });
    }
}
exports.CheckFreeDiskSpaceIndicator = CheckFreeDiskSpaceIndicator;
//# sourceMappingURL=CheckFreeDiskSpaceIndicator.js.map