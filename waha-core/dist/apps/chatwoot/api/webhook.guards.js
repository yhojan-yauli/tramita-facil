"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetExternalEcho = SetExternalEcho;
exports.IsExternalEcho = IsExternalEcho;
function SetExternalEcho(body) {
    body.content_attributes = Object.assign(Object.assign({}, body.content_attributes), { external_echo: true });
}
function IsExternalEcho(body) {
    var _a;
    return Boolean((_a = body === null || body === void 0 ? void 0 : body.content_attributes) === null || _a === void 0 ? void 0 : _a.external_echo);
}
//# sourceMappingURL=webhook.guards.js.map