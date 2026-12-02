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
exports.CallsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const SessionApiParam_1 = require("../nestjs/params/SessionApiParam");
const manager_abc_1 = require("../core/abc/manager.abc");
const session_abc_1 = require("../core/abc/session.abc");
const calls_dto_1 = require("../structures/calls.dto");
const policies_guard_1 = require("../core/auth/policies.guard");
const policies_decorator_1 = require("../core/auth/policies.decorator");
const policies_1 = require("../core/auth/policies");
const casl_types_1 = require("../core/auth/casl.types");
let CallsController = class CallsController {
    constructor(manager) {
        this.manager = manager;
    }
    rejectCall(session, request) {
        return session.rejectCall(request.from, request.id);
    }
};
exports.CallsController = CallsController;
__decorate([
    (0, common_1.Post)('reject'),
    SessionApiParam_1.SessionApiParam,
    (0, swagger_1.ApiOperation)({ summary: 'Reject incoming call' }),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true, whitelist: true })),
    openapi.ApiResponse({ status: 201 }),
    __param(0, SessionApiParam_1.WorkingSessionParam),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [session_abc_1.WhatsappSession,
        calls_dto_1.RejectCallRequest]),
    __metadata("design:returntype", void 0)
], CallsController.prototype, "rejectCall", null);
exports.CallsController = CallsController = __decorate([
    (0, swagger_1.ApiSecurity)('api_key'),
    (0, common_1.Controller)('api/:session/calls'),
    (0, swagger_1.ApiTags)('📞 Calls'),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanSession)(casl_types_1.Action.Send, (0, policies_1.FromParam)('session'))),
    __metadata("design:paramtypes", [manager_abc_1.SessionManager])
], CallsController);
//# sourceMappingURL=calls.controller.js.map