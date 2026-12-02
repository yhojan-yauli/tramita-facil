"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionName = SessionName;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
const DB_NAME_LIMIT = 64;
const DB_NAME_MAX_PREFIX_LEN = 'waha_noweb'.length;
function SessionName() {
    return (0, common_1.applyDecorators)((0, class_validator_1.IsString)(), (0, class_validator_1.MaxLength)(DB_NAME_LIMIT - DB_NAME_MAX_PREFIX_LEN), (0, class_validator_1.Matches)(/^[a-zA-Z0-9_-]*$/, {
        message: 'Session name can only contain alphanumeric characters, hyphens, and underscores (a-z, A-Z, 0-9, -, _) or be empty',
    }));
}
//# sourceMappingURL=SessionName.js.map