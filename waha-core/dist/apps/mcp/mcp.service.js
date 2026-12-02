"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.McpService = void 0;
const common_1 = require("@nestjs/common");
const streamableHttp_js_1 = require("@modelcontextprotocol/sdk/server/streamableHttp.js");
const mcp_server_1 = require("./mcp.server");
const send_tools_1 = require("./tools/send.tools");
const auth_tools_1 = require("./tools/auth.tools");
const sessions_tools_1 = require("./tools/sessions.tools");
const chats_tools_1 = require("./tools/chats.tools");
const WAHASelf_1 = require("../app_sdk/waha/WAHASelf");
const api_tools_1 = require("./tools/api.tools");
const apps_tools_1 = require("./tools/apps.tools");
const calls_tools_1 = require("./tools/calls.tools");
const channels_tools_1 = require("./tools/channels.tools");
const contacts_tools_1 = require("./tools/contacts.tools");
const groups_tools_1 = require("./tools/groups.tools");
const labels_tools_1 = require("./tools/labels.tools");
const lids_tools_1 = require("./tools/lids.tools");
const ping_tools_1 = require("./tools/ping.tools");
const presence_tools_1 = require("./tools/presence.tools");
const profile_tools_1 = require("./tools/profile.tools");
const status_tools_1 = require("./tools/status.tools");
const server_tools_1 = require("./tools/server.tools");
const keys_tools_1 = require("./tools/keys.tools");
let McpService = class McpService {
    async handlePost(req, res) {
        const apiKey = req.headers['x-api-key'];
        const api = new WAHASelf_1.WAHASelf(apiKey);
        const server = new mcp_server_1.WMcpServer([
            new ping_tools_1.PingTools(api),
            new send_tools_1.SendTools(api),
            new auth_tools_1.AuthTools(api),
            new sessions_tools_1.SessionTools(api),
            new chats_tools_1.ChatTools(api),
            new api_tools_1.ApiTools(api),
            new calls_tools_1.CallTools(api),
            new channels_tools_1.ChannelTools(api),
            new contacts_tools_1.ContactTools(api),
            new groups_tools_1.GroupTools(api),
            new labels_tools_1.LabelTools(api),
            new lids_tools_1.LidTools(api),
            new presence_tools_1.PresenceTools(api),
            new profile_tools_1.ProfileTools(api),
            new status_tools_1.StatusTools(api),
            new server_tools_1.ServerTools(api),
            new keys_tools_1.KeysTools(api),
            new apps_tools_1.AppsTools(api),
        ]);
        const transport = new streamableHttp_js_1.StreamableHTTPServerTransport({
            sessionIdGenerator: undefined,
        });
        res.on('close', () => {
            transport.close();
            server.close();
        });
        await server.connect(transport);
        await transport.handleRequest(req, res, req.body);
    }
};
exports.McpService = McpService;
exports.McpService = McpService = __decorate([
    (0, common_1.Injectable)()
], McpService);
//# sourceMappingURL=mcp.service.js.map