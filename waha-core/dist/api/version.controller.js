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
exports.VersionController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const environment_dto_1 = require("../structures/environment.dto");
const version_1 = require("../version");
const policies_guard_1 = require("../core/auth/policies.guard");
const policies_decorator_1 = require("../core/auth/policies.decorator");
const policies_1 = require("../core/auth/policies");
const casl_types_1 = require("../core/auth/casl.types");
let VersionController = class VersionController {
    get() {
        return version_1.VERSION;
    }
};
exports.VersionController = VersionController;
__decorate([
    (0, common_1.Get)(''),
    (0, swagger_1.ApiOperation)({
        summary: 'Get the server version ',
        deprecated: true,
        description: "Use 'GET /api/server/version' instead ",
    }),
    openapi.ApiResponse({ status: 200, type: require("../structures/environment.dto").WAHAEnvironment }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", environment_dto_1.WAHAEnvironment)
], VersionController.prototype, "get", null);
exports.VersionController = VersionController = __decorate([
    (0, swagger_1.ApiSecurity)('api_key'),
    (0, common_1.Controller)('api/version'),
    (0, swagger_1.ApiTags)('🔍 Observability'),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_decorator_1.CheckPolicies)((0, policies_1.CanServer)(casl_types_1.Action.Retrieve))
], VersionController);
//# sourceMappingURL=version.controller.js.map