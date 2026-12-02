"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WMcpServer = void 0;
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const version_1 = require("../../version");
const tool_1 = require("./decorators/tool");
const resource_1 = require("./decorators/resource");
class WMcpServer {
    constructor(controllers) {
        this.mcp = new mcp_js_1.McpServer({
            name: 'whatsapp-server-mcp',
            version: `${version_1.VERSION.version} (${version_1.VERSION.engine}, ${version_1.VERSION.tier}, ${version_1.VERSION.platform})`,
        });
        for (const controller of controllers) {
            for (const { name, config, method } of (0, tool_1.getTools)(controller)) {
                this.mcp.registerTool(name, config, controller[method].bind(controller));
            }
            for (const { name, uri, config, method } of (0, resource_1.getResources)(controller)) {
                this.mcp.registerResource(name, uri, config, controller[method].bind(controller));
            }
            for (const { name, uriTemplate, config, method } of (0, resource_1.getResourceTemplates)(controller)) {
                const template = new mcp_js_1.ResourceTemplate(uriTemplate, {
                    list: undefined,
                });
                this.mcp.registerResource(name, template, config, controller[method].bind(controller));
            }
        }
    }
    connect(transport) {
        return this.mcp.connect(transport);
    }
    close() {
        return this.mcp.close();
    }
}
exports.WMcpServer = WMcpServer;
//# sourceMappingURL=mcp.server.js.map