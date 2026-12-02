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
exports.AppsTools = void 0;
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const apps_zod_1 = require("./apps.zod");
const zod_1 = require("zod");
class AppsTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async purge({ app, session }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/apps/${app}/${session}/purge`,
        });
    }
}
exports.AppsTools = AppsTools;
__decorate([
    (0, tool_1.Tool)('apps-purge', {
        title: 'Purge app storage',
        description: "Purge an app's stored data (messages, caches) for a session. " +
            'The app itself stays configured and keeps working.',
        inputSchema: apps_zod_1.AppPurgeInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppsTools.prototype, "purge", null);
//# sourceMappingURL=apps.tools.js.map