"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminRules = AdminRules;
exports.SessionRules = SessionRules;
const casl_types_1 = require("./casl.types");
function AdminRules() {
    return [
        {
            action: casl_types_1.Action.Manage,
            subject: 'all',
        },
    ];
}
const DefaultSessionActions = {
    delete: false,
    setting: true,
    control: true,
    app: true,
    read: true,
    send: true,
};
function SessionRules(name, rules = null) {
    const actions = rules !== null && rules !== void 0 ? rules : DefaultSessionActions;
    const result = [
        {
            action: 'retrieve',
            subject: 'server',
        },
        {
            action: casl_types_1.Action.List,
            subject: 'session',
        },
        { action: casl_types_1.Action.Retrieve, subject: 'session', conditions: { name: name } },
    ];
    if (actions.read) {
        result.push({
            action: casl_types_1.Action.Read,
            subject: 'session',
            conditions: { name: name },
        });
    }
    if (actions.send) {
        result.push({
            action: casl_types_1.Action.Send,
            subject: 'session',
            conditions: { name: name },
        });
    }
    if (actions.control) {
        result.push({
            action: casl_types_1.Action.Control,
            subject: 'session',
            conditions: { name: name },
        });
    }
    if (actions.setting) {
        result.push({
            action: casl_types_1.Action.Setting,
            subject: 'session',
            conditions: { name: name },
        });
    }
    if (actions.app) {
        result.push({
            action: casl_types_1.Action.App,
            subject: 'session',
            conditions: { name: name },
        });
    }
    if (actions.delete) {
        result.push({
            action: casl_types_1.Action.Delete,
            subject: 'session',
            conditions: { name: name },
        });
    }
    return result;
}
//# sourceMappingURL=casl.rules.js.map