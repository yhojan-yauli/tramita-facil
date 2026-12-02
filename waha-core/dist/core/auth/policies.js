"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CanSession = CanSession;
exports.FromParam = FromParam;
exports.FromBody = FromBody;
exports.FromQuery = FromQuery;
exports.CanServer = CanServer;
const common_1 = require("@nestjs/common");
const casl_types_1 = require("./casl.types");
function requireSessionName(value) {
    if (typeof value !== 'string' || !value.trim()) {
        throw new common_1.BadRequestException('Session name is required');
    }
    return value;
}
function CanSession(action, name) {
    return (ability, context) => {
        const req = context.switchToHttp().getRequest();
        if (name) {
            const sessionName = requireSessionName(name(req));
            return ability.can(action, new casl_types_1.session(sessionName));
        }
        return ability.can(action, 'session');
    };
}
function FromParam(key = 'session') {
    return (req) => { var _a; return (_a = req.params) === null || _a === void 0 ? void 0 : _a[key]; };
}
function FromBody(key = 'session') {
    return (req) => { var _a; return (_a = req.body) === null || _a === void 0 ? void 0 : _a[key]; };
}
function FromQuery(key = 'session') {
    return (req) => { var _a; return (_a = req.query) === null || _a === void 0 ? void 0 : _a[key]; };
}
function CanServer(action) {
    return (ability, context) => {
        return ability.can(action, 'server');
    };
}
//# sourceMappingURL=policies.js.map