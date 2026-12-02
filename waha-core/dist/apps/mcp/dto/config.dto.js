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
exports.McpAppConfig = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const apikeys_dto_1 = require("../../../structures/apikeys.dto");
class McpAppConfig {
    static _OPENAPI_METADATA_FACTORY() {
        return { actions: { required: true, type: () => require("../../../structures/apikeys.dto").SessionActionsDTO }, key_id: { required: false, type: () => String }, key: { required: false, type: () => String } };
    }
}
exports.McpAppConfig = McpAppConfig;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: apikeys_dto_1.SessionActionsDTO,
        description: 'Permission scopes for the generated API key.',
    }),
    (0, class_validator_1.IsDefined)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => apikeys_dto_1.SessionActionsDTO),
    __metadata("design:type", apikeys_dto_1.SessionActionsDTO)
], McpAppConfig.prototype, "actions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'key_id_00000000000000000000000000',
        required: false,
        nullable: true,
        readOnly: true,
        description: 'ID of the API key created for this app. Read-only.',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], McpAppConfig.prototype, "key_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'key_11111111111AAAAAAAAAAAAAAAAAAAAA',
        required: false,
        nullable: true,
        readOnly: true,
        description: 'The API key value. Populated on read; not persisted in this record.',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], McpAppConfig.prototype, "key", void 0);
//# sourceMappingURL=config.dto.js.map