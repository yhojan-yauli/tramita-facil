"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDurationMs = parseDurationMs;
exports.IsDuration = IsDuration;
const class_validator_1 = require("class-validator");
const ms = require("ms");
function parseDurationMs(value) {
    if (typeof value !== 'string' || !value.trim()) {
        return null;
    }
    let duration;
    try {
        duration = ms(value);
    }
    catch (_a) {
        return null;
    }
    if (typeof duration !== 'number' || Number.isNaN(duration) || duration < 0) {
        return null;
    }
    return duration;
}
function IsDuration(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: 'isDuration',
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            validator: {
                validate(value) {
                    return parseDurationMs(value) !== null;
                },
                defaultMessage() {
                    return 'must be a duration string like "30m", "24h" or "7d".';
                },
            },
        });
    };
}
//# sourceMappingURL=IsDuration.js.map