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
exports.ServerTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const server_zod_1 = require("./server.zod");
class ServerTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async version() {
        return this.textRequest({
            method: 'GET',
            url: '/api/server/version',
        });
    }
    async status() {
        return this.textRequest({
            method: 'GET',
            url: '/api/server/status',
        });
    }
    async environment(params) {
        return this.textRequest({
            method: 'GET',
            url: '/api/server/environment',
            params: params,
        });
    }
    async stop(body) {
        return this.textRequest({
            method: 'POST',
            url: '/api/server/stop',
            data: body,
        });
    }
}
exports.ServerTools = ServerTools;
__decorate([
    (0, tool_1.Tool)('server-version', {
        title: 'Get server version',
        description: 'Get the version and build information of the WAHA server',
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerTools.prototype, "version", null);
__decorate([
    (0, tool_1.Tool)('server-status', {
        title: 'Get server status',
        description: 'Get server uptime, start timestamp, and worker information',
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerTools.prototype, "status", null);
__decorate([
    (0, tool_1.Tool)('server-environment', {
        title: 'Get server environment',
        description: 'Get environment variables from the server (WAHA_* and WHATSAPP_* by default)',
        inputSchema: server_zod_1.EnvironmentInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ServerTools.prototype, "environment", null);
__decorate([
    (0, tool_1.Tool)('server-stop', {
        title: 'Stop the server',
        description: 'Stop (and restart) the WAHA server. Use force=true for immediate termination.',
        inputSchema: server_zod_1.StopInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ServerTools.prototype, "stop", null);
//# sourceMappingURL=server.tools.js.map