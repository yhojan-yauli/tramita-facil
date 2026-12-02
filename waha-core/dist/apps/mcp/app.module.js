"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apps_1 = require("../app_sdk/apps/apps");
const mcp_controller_1 = require("./api/mcp.controller");
const mcp_service_1 = require("./mcp.service");
const McpAppService_1 = require("./services/McpAppService");
const http_paths_module_1 = require("../../plugins/http.paths.module");
const McpAppModule = {
    name: apps_1.AppName.mcp,
    openapi: {
        title: 'MCP',
        description: 'Model Context Protocol (MCP) server for AI clients',
    },
    definition: {
        plainkey: false,
        queue: false,
        migrations: false,
        restartOnChange: false,
        unique: false,
    },
    nestjs: {
        imports: [
            (0, http_paths_module_1.HttpPathsRegistration)({ prefix: '/mcp', include: { authBasic: false } }, { prefix: 'mcp', include: { authApiKey: true } }),
        ],
        controllers: [mcp_controller_1.McpController],
        providers: [mcp_service_1.McpService, McpAppService_1.McpAppService],
    },
    Service: McpAppService_1.McpAppService,
};
exports.default = McpAppModule;
//# sourceMappingURL=app.module.js.map