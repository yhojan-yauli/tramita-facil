"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KeysTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const responses_1 = require("../responses");
const keys_zod_1 = require("./keys.zod");
class KeysTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async getScopedKey({ session, scope }) {
        let key = null;
        if (scope === 'media') {
            key = await this.mediaApiKey(session);
        }
        else {
            key = await this.controlApiKey(session);
        }
        if (!key) {
            return (0, responses_1.TextMcpResponse)(JSON.stringify({
                error: 'Could not mint a scoped API key. Check that the session exists and that your key has access to it.',
            }));
        }
        return (0, responses_1.TextMcpResponse)(JSON.stringify({ scope: scope, key: key }));
    }
}
exports.KeysTools = KeysTools;
__decorate([
    (0, tool_1.Tool)('keys-get-scoped-key', {
        title: 'Get a scoped API key',
        description: 'Create or get a minimal, scoped API key for a session. ' +
            'Use "media" scope for a download-only key to fetch media files, ' +
            'or "control" scope for a control-only key to open the QR code / screenshot in a browser. ' +
            'The returned key is far weaker than your own key and is safe to hand to the user for that single purpose.',
        inputSchema: keys_zod_1.ScopedKeyInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], KeysTools.prototype, "getScopedKey", null);
//# sourceMappingURL=keys.tools.js.map