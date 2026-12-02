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
exports.ApiTools = void 0;
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const api_zod_1 = require("./api.zod");
const config_1 = require("../../../core/auth/config");
const zod_1 = require("zod");
class ApiTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async openapi() {
        const headers = {};
        const swaggerUser = config_1.Auth.swagger.username.value;
        const swaggerPassword = config_1.Auth.swagger.password.value;
        if (swaggerUser && swaggerPassword) {
            const encoded = Buffer.from(`${swaggerUser}:${swaggerPassword}`).toString('base64');
            headers['Authorization'] = `Basic ${encoded}`;
        }
        return this.textRequest({
            method: 'GET',
            url: '/-json',
            headers: headers,
        });
    }
    async call({ path, method, body }) {
        return this.textRequest({
            method: method,
            url: path,
            data: body,
        });
    }
}
exports.ApiTools = ApiTools;
__decorate([
    (0, tool_1.Tool)('api-openapi', {
        title: 'Get OpenAPI schema for HTTP API',
        description: 'Get the latest OpenAPI schema for the HTTP API available to call in the "api-call" tool. ' +
            'Use it as a last option if no native tools are found. ' +
            'Find appropriate /api/send.* methods to send messages to direct chats (lid, c.us), groups (g.us) and channels/newsletter (@newsletter). ' +
            'Use api/:session/status to send status.',
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ApiTools.prototype, "openapi", null);
__decorate([
    (0, tool_1.Tool)('api-call', {
        title: 'Call HTTP API',
        description: 'Call HTTP API for certain method if no native MCP tools available. ' +
            'Before calling fetch "api-openapi" tool to get the latest openapi spec. ' +
            'Use it as last option if no native tools are found.',
        inputSchema: api_zod_1.APIInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ApiTools.prototype, "call", null);
//# sourceMappingURL=api.tools.js.map