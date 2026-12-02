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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const sessions_zod_1 = require("./sessions.zod");
class SessionTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async list(params) {
        params.all = true;
        return this.textRequest({
            method: 'GET',
            url: '/api/sessions',
            params: params,
        });
    }
    async get({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/sessions/${session}`,
        });
    }
    async create(body) {
        return this.textRequest({
            method: 'POST',
            url: '/api/sessions',
            data: body,
        });
    }
    async update(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/sessions/${session}`,
            data: body,
        });
    }
    async delete({ session }) {
        return this.textRequest({
            method: 'DELETE',
            url: `/api/sessions/${session}`,
        });
    }
    async start({ session }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/sessions/${session}/start`,
        });
    }
    async stop({ session }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/sessions/${session}/stop`,
        });
    }
    async logout(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/sessions/${session}/logout`,
            data: body,
        });
    }
    async restart({ session }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/sessions/${session}/restart`,
        });
    }
    async capping({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/sessions/${session}/capping`,
        });
    }
    async timelock({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/sessions/${session}/timelock`,
        });
    }
}
exports.SessionTools = SessionTools;
__decorate([
    (0, tool_1.Tool)('sessions-list', {
        title: 'List sessions',
        description: 'List all WhatsApp sessions',
        inputSchema: sessions_zod_1.SessionListInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "list", null);
__decorate([
    (0, tool_1.Tool)('sessions-get', {
        title: 'Get session',
        description: 'Get information about a WhatsApp session',
        inputSchema: sessions_zod_1.SessionNameInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "get", null);
__decorate([
    (0, tool_1.Tool)('sessions-create', {
        title: 'Create session',
        description: 'Create a new WhatsApp session',
        inputSchema: sessions_zod_1.SessionCreateInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "create", null);
__decorate([
    (0, tool_1.Tool)('sessions-update', {
        title: 'Update session',
        description: 'Update config of an existing WhatsApp session',
        inputSchema: sessions_zod_1.SessionUpdateInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "update", null);
__decorate([
    (0, tool_1.Tool)('sessions-delete', {
        title: 'Delete session',
        description: 'Delete a WhatsApp session (stops and logs out)',
        inputSchema: sessions_zod_1.SessionNameInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "delete", null);
__decorate([
    (0, tool_1.Tool)('sessions-start', {
        title: 'Start session',
        description: 'Start an existing WhatsApp session',
        inputSchema: sessions_zod_1.SessionNameInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "start", null);
__decorate([
    (0, tool_1.Tool)('sessions-stop', {
        title: 'Stop session',
        description: 'Stop a running WhatsApp session',
        inputSchema: sessions_zod_1.SessionNameInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "stop", null);
__decorate([
    (0, tool_1.Tool)('sessions-logout', {
        title: 'Logout session',
        description: 'Logout from a WhatsApp session. Optionally purge app storage via apps.purge.',
        inputSchema: sessions_zod_1.SessionLogoutInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "logout", null);
__decorate([
    (0, tool_1.Tool)('sessions-restart', {
        title: 'Restart session',
        description: 'Restart a WhatsApp session',
        inputSchema: sessions_zod_1.SessionNameInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "restart", null);
__decorate([
    (0, tool_1.Tool)('sessions-capping', {
        title: 'Get message capping',
        description: 'Fetch the account new-chat message capping (per-cycle quota).',
        inputSchema: sessions_zod_1.SessionNameInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "capping", null);
__decorate([
    (0, tool_1.Tool)('sessions-timelock', {
        title: 'Get reachout timelock',
        description: 'Fetch the account reachout timelock state ' +
            '(the restriction behind error 463 when messaging new contacts).',
        inputSchema: sessions_zod_1.SessionNameInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionTools.prototype, "timelock", null);
//# sourceMappingURL=sessions.tools.js.map