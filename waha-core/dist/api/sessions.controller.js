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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const unprocessable_entity_exception_1 = require("@nestjs/common/exceptions/unprocessable-entity.exception");
const swagger_1 = require("@nestjs/swagger");
const SessionApiParam_1 = require("../nestjs/params/SessionApiParam");
const WAHAValidationPipe_1 = require("../nestjs/pipes/WAHAValidationPipe");
const sessions_deprecated_dto_1 = require("../structures/sessions.deprecated.dto");
const session_abc_1 = require("../core/abc/session.abc");
const sessions_dto_1 = require("../structures/sessions.dto");
const sessions_examples_1 = require("./sessions.examples");
const casl_ability_1 = require("../core/auth/casl.ability");
const policies_decorator_1 = require("../core/auth/policies.decorator");
const policies_guard_1 = require("../core/auth/policies.guard");
const policies_1 = require("../core/auth/policies");
const casl_types_1 = require("../core/auth/casl.types");
const SessionService_1 = require("../core/services/SessionService");
let SessionsController = class SessionsController {
    constructor(sessionService) {
        this.sessionService = sessionService;
    }
    async list(query, req) {
        var _a, _b;
        let sessions = await this.sessionService.getSessions(query.all);
        if (!((_a = req.user) === null || _a === void 0 ? void 0 : _a.isAdmin)) {
            sessions = (0, casl_ability_1.FilterSessions)(req.ability, casl_types_1.Action.Retrieve, sessions);
        }
        if ((_b = query.expand) === null || _b === void 0 ? void 0 : _b.includes(sessions_dto_1.SessionExpand.apps)) {
            await this.sessionService.expandSessionApps(sessions);
        }
        return sessions;
    }
    async get(name, query) {
        var _a;
        const session = await this.sessionService.getSession(name);
        if ((_a = query.expand) === null || _a === void 0 ? void 0 : _a.includes(sessions_dto_1.SessionExpand.apps)) {
            await this.sessionService.expandSessionApps([session]);
        }
        return session;
    }
    getMe(session) {
        return this.sessionService.getSessionMe(session);
    }
    fetchMessageCapping(session) {
        return session.fetchMessageCapping();
    }
    fetchReachoutTimelock(session) {
        return session.fetchReachoutTimelock();
    }
    async create(request) {
        return this.sessionService.createSession(request);
    }
    async update(name, request) {
        return this.sessionService.updateSession(name, request);
    }
    async delete(name) {
        return this.sessionService.deleteSession(name);
    }
    async start(name) {
        return this.sessionService.startSession(name);
    }
    async stop(name) {
        return this.sessionService.stopSession(name);
    }
    async logout(name, request) {
        return this.sessionService.logoutSession(name, request);
    }
    async restart(name) {
        return this.sessionService.restartSession(name);
    }
    async DEPRACATED_start(request) {
        if (!request.name) {
            throw new unprocessable_entity_exception_1.UnprocessableEntityException('Session name is required');
        }
        if (this.sessionService.isSessionRunning(request.name)) {
            throw new unprocessable_entity_exception_1.UnprocessableEntityException(`Session '${request.name}' is already started.`);
        }
        return this.sessionService.upsertAndStartSession(request.name, request.config);
    }
    async DEPRECATED_stop(request) {
        if (!request.name) {
            throw new unprocessable_entity_exception_1.UnprocessableEntityException('Session name is required');
        }
        if (request.logout) {
            await this.sessionService.deleteSession(request.name);
        }
        else {
            await this.sessionService.stopSession(request.name);
        }
    }
    async DEPRECATED_logout(request) {
        if (!request.name) {
            throw new unprocessable_entity_exception_1.UnprocessableEntityException('Session name is required');
        }
        await this.sessionService.deleteSession(request.name);
    }
};
exports.SessionsController = SessionsController;
__decorate([
    (0, common_1.Get)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'List all sessions' }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.List)),
    (0, swagger_1.ApiOAuth2)(['read:items']),
    openapi.ApiResponse({ status: 200, type: [require("../structures/sessions.dto").SessionInfo] }),
    __param(0, (0, common_1.Query)(new WAHAValidationPipe_1.WAHAValidationPipe())),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sessions_dto_1.ListSessionsQuery, Object]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('/:session'),
    (0, swagger_1.ApiOperation)({ summary: 'Get session information' }),
    SessionApiParam_1.SessionApiParam,
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Read, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 200, type: require("../structures/sessions.dto").SessionInfo }),
    __param(0, (0, common_1.Param)('session')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, sessions_dto_1.SessionInfoQuery]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "get", null);
__decorate([
    (0, common_1.Get)(':session/me'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({ summary: 'Get information about the authenticated account' }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Read, (0, policies_1.FromParam)('session'))),
    openapi.ApiResponse({ status: 200, type: require("../structures/sessions.dto").MeInfo }),
    __param(0, SessionApiParam_1.SessionParam),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [session_abc_1.WhatsappSession]),
    __metadata("design:returntype", sessions_dto_1.MeInfo)
], SessionsController.prototype, "getMe", null);
__decorate([
    (0, common_1.Get)(':session/capping'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'Fetch the account new-chat message capping (per-cycle quota)',
        description: 'Fetch a fresh new-chat message capping (quota) state from WhatsApp. ' +
            'The same value is also available under me.messageCapping in the session ' +
            'info, and changes are pushed through the session.status event.',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Read, (0, policies_1.FromParam)('session'))),
    openapi.ApiResponse({ status: 200, type: require("../structures/sessions.dto").MessageCappingData }),
    __param(0, SessionApiParam_1.SessionParam),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [session_abc_1.WhatsappSession]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "fetchMessageCapping", null);
__decorate([
    (0, common_1.Get)(':session/timelock'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'Fetch the account reachout timelock state',
        description: 'Fetch a fresh reachout timelock state from WhatsApp - the restriction ' +
            'behind "server returned error 463" when messaging new contacts. ' +
            'The same value is also available under me.reachoutTimelock in the session ' +
            'info, and changes are pushed through the session.status event.',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Read, (0, policies_1.FromParam)('session'))),
    openapi.ApiResponse({ status: 200, type: require("../structures/sessions.dto").ReachoutTimelockData }),
    __param(0, SessionApiParam_1.SessionParam),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [session_abc_1.WhatsappSession]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "fetchReachoutTimelock", null);
__decorate([
    (0, common_1.Post)(''),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a session',
        description: 'Create session a new session (and start it at the same time if required).',
    }),
    (0, swagger_1.ApiBody)({ type: sessions_dto_1.SessionCreateRequest, examples: sessions_examples_1.SessionExamples }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Create)),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201, type: require("../structures/sessions.dto").SessionDTO }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sessions_dto_1.SessionCreateRequest]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':session'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a session' }),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiBody)({ type: sessions_dto_1.SessionUpdateRequest, examples: sessions_examples_1.SessionExamples }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Setting, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe({ forbidNonWhitelisted: false })),
    openapi.ApiResponse({ status: 200, type: require("../structures/sessions.dto").SessionDTO }),
    __param(0, (0, common_1.Param)('session')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, sessions_dto_1.SessionUpdateRequest]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':session'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'Delete the session',
        description: 'Delete the session with the given name. Stop and logout as well. Idempotent operation.',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Delete, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('session')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "delete", null);
__decorate([
    (0, common_1.Post)(':session/start'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'Start the session',
        description: 'Start the session with the given name. The session must exist. Idempotent operation.',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201, type: require("../structures/sessions.dto").SessionDTO }),
    __param(0, (0, common_1.Param)('session')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "start", null);
__decorate([
    (0, common_1.Post)(':session/stop'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'Stop the session',
        description: 'Stop the session with the given name. Idempotent operation.',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201, type: require("../structures/sessions.dto").SessionDTO }),
    __param(0, (0, common_1.Param)('session')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "stop", null);
__decorate([
    (0, common_1.Post)(':session/logout'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'Logout from the session',
        description: 'Logout the session, restart a session if it was not STOPPED',
    }),
    (0, swagger_1.ApiBody)({ type: sessions_dto_1.SessionLogoutRequest, required: false }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201, type: require("../structures/sessions.dto").SessionDTO }),
    __param(0, (0, common_1.Param)('session')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, sessions_dto_1.SessionLogoutRequest]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "logout", null);
__decorate([
    (0, common_1.Post)(':session/restart'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({
        summary: 'Restart the session',
        description: 'Restart the session with the given name.',
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromParam)('session'))),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    openapi.ApiResponse({ status: 201, type: require("../structures/sessions.dto").SessionDTO }),
    __param(0, (0, common_1.Param)('session')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "restart", null);
__decorate([
    (0, common_1.Post)('/start/'),
    (0, swagger_1.ApiOperation)({
        summary: 'Upsert and Start session',
        description: 'Create session (if not exists) or update a config (if exists) and start it.',
        deprecated: true,
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromBody)('name'))),
    openapi.ApiResponse({ status: 201, type: require("../structures/sessions.dto").SessionDTO }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sessions_deprecated_dto_1.SessionStartDeprecatedRequest]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "DEPRACATED_start", null);
__decorate([
    (0, common_1.Post)('/stop/'),
    (0, swagger_1.ApiOperation)({
        summary: 'Stop (and Logout if asked) session',
        description: 'Stop session and Logout by default.',
        deprecated: true,
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromBody)('name'))),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sessions_deprecated_dto_1.SessionStopDeprecatedRequest]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "DEPRECATED_stop", null);
__decorate([
    (0, common_1.Post)('/logout/'),
    (0, swagger_1.ApiOperation)({
        summary: 'Logout and Delete session.',
        description: 'Stop, Logout and Delete session.',
        deprecated: true,
    }),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Control, (0, policies_1.FromBody)('name'))),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sessions_deprecated_dto_1.SessionLogoutDeprecatedRequest]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "DEPRECATED_logout", null);
exports.SessionsController = SessionsController = __decorate([
    (0, swagger_1.ApiSecurity)('api_key'),
    (0, common_1.Controller)('api/sessions'),
    (0, swagger_1.ApiTags)('🖥️ Sessions'),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    __metadata("design:paramtypes", [SessionService_1.SessionService])
], SessionsController);
//# sourceMappingURL=sessions.controller.js.map