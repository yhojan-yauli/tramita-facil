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
exports.PingTools = void 0;
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
class PingTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async ping() {
        return this.textRequest({
            method: 'GET',
            url: '/ping',
        });
    }
}
exports.PingTools = PingTools;
__decorate([
    (0, tool_1.Tool)('ping', {
        title: 'Ping the server',
        description: 'Check if the WAHA server is alive and responding',
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PingTools.prototype, "ping", null);
//# sourceMappingURL=ping.tools.js.map