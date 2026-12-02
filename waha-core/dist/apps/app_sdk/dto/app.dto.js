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
exports.App = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const apps_1 = require("../apps/apps");
class App {
    constructor() {
        this.enabled = true;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, session: { required: true, type: () => String }, app: { required: true, enum: require("../apps/apps").AppName }, enabled: { required: false, type: () => Boolean, default: true }, config: { required: true } };
    }
}
exports.App = App;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], App.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], App.prototype, "session", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(apps_1.AppName),
    __metadata("design:type", String)
], App.prototype, "app", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Enable or disable this app without deleting it. If omitted, treated as enabled (true).',
        required: false,
        default: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], App.prototype, "enabled", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)((options) => {
        var _a;
        const name = (_a = options === null || options === void 0 ? void 0 : options.object) === null || _a === void 0 ? void 0 : _a.app;
        if (!name) {
            return Object;
        }
        return (0, apps_1.GetAppConfigClass)(name);
    }),
    __metadata("design:type", Object)
], App.prototype, "config", void 0);
(0, swagger_1.ApiExtraModels)(...Object.values(apps_1.AppConfigClasses))(App);
//# sourceMappingURL=app.dto.js.map