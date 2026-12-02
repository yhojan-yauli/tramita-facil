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
require("reflect-metadata");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const zod_1 = require("zod");
const DtoToZod_1 = require("./DtoToZod");
function expectSchemasToEqual(schema1, schema2) {
    expect(zod_1.z.toJSONSchema(schema1)).toEqual(zod_1.z.toJSONSchema(schema2));
}
describe('DtoToZod', () => {
    describe('primitive types', () => {
        it('converts @IsString to z.string()', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                __metadata("design:type", String)
            ], Dto.prototype, "name", void 0);
            const Expected = zod_1.z.object({
                name: zod_1.z.string(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('converts @IsNumber to z.number()', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsNumber)(),
                __metadata("design:type", Number)
            ], Dto.prototype, "count", void 0);
            const Expected = zod_1.z.object({
                count: zod_1.z.number(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('converts @IsBoolean to z.boolean()', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsBoolean)(),
                __metadata("design:type", Boolean)
            ], Dto.prototype, "flag", void 0);
            const Expected = zod_1.z.object({
                flag: zod_1.z.boolean(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('optional fields', () => {
        it('marks @IsOptional fields as optional', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsNumber)(),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", Number)
            ], Dto.prototype, "limit", void 0);
            const Expected = zod_1.z.object({
                limit: zod_1.z.number().optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('marks @ApiPropertyOptional fields as optional', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                (0, swagger_1.ApiPropertyOptional)({ description: 'Optional name' }),
                __metadata("design:type", String)
            ], Dto.prototype, "name", void 0);
            const Expected = zod_1.z.object({
                name: zod_1.z.string().optional().describe('Optional name'),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('marks @ApiProperty({ required: false }) fields as optional', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsBoolean)(),
                (0, swagger_1.ApiProperty)({ required: false }),
                __metadata("design:type", Boolean)
            ], Dto.prototype, "active", void 0);
            const Expected = zod_1.z.object({
                active: zod_1.z.boolean().optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('required fields fail without value', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                __metadata("design:type", String)
            ], Dto.prototype, "name", void 0);
            const Expected = zod_1.z.object({
                name: zod_1.z.string(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('default values', () => {
        it('picks up default from class field initializer', () => {
            class Dto {
                constructor() {
                    this.active = true;
                }
            }
            __decorate([
                (0, class_validator_1.IsBoolean)(),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", Boolean)
            ], Dto.prototype, "active", void 0);
            const Expected = zod_1.z.object({
                active: zod_1.z.boolean().optional().default(true),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('picks up default from @ApiProperty', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsBoolean)(),
                (0, class_validator_1.IsOptional)(),
                (0, swagger_1.ApiProperty)({ default: false, description: 'Enable feature' }),
                __metadata("design:type", Boolean)
            ], Dto.prototype, "enabled", void 0);
            const Expected = zod_1.z.object({
                enabled: zod_1.z
                    .boolean()
                    .optional()
                    .default(false)
                    .describe('Enable feature'),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('does not apply default to required fields', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsNumber)(),
                __metadata("design:type", Number)
            ], Dto.prototype, "count", void 0);
            const Expected = zod_1.z.object({
                count: zod_1.z.number(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('prefers @ApiProperty default over instance default', () => {
            class Dto {
                constructor() {
                    this.val = 1;
                }
            }
            __decorate([
                (0, class_validator_1.IsNumber)(),
                (0, class_validator_1.IsOptional)(),
                (0, swagger_1.ApiProperty)({ default: 99 }),
                __metadata("design:type", Number)
            ], Dto.prototype, "val", void 0);
            const Expected = zod_1.z.object({
                val: zod_1.z.number().optional().default(99),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('descriptions', () => {
        it('applies @ApiProperty description to required field', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                (0, swagger_1.ApiProperty)({ description: 'Session identifier' }),
                __metadata("design:type", String)
            ], Dto.prototype, "session", void 0);
            const Expected = zod_1.z.object({
                session: zod_1.z.string().describe('Session identifier'),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('applies description to optional field with default', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsBoolean)(),
                (0, class_validator_1.IsOptional)(),
                (0, swagger_1.ApiProperty)({
                    description: 'Include stopped sessions',
                    default: false,
                }),
                __metadata("design:type", Boolean)
            ], Dto.prototype, "all", void 0);
            const Expected = zod_1.z.object({
                all: zod_1.z
                    .boolean()
                    .optional()
                    .default(false)
                    .describe('Include stopped sessions'),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('string refinements', () => {
        it('applies @IsUrl as .url()', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsUrl)(),
                __metadata("design:type", String)
            ], Dto.prototype, "webhookUrl", void 0);
            const Expected = zod_1.z.object({
                webhookUrl: zod_1.z.string().url(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('applies @MaxLength', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                (0, class_validator_1.MaxLength)(10),
                __metadata("design:type", String)
            ], Dto.prototype, "name", void 0);
            const Expected = zod_1.z.object({
                name: zod_1.z.string().max(10),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('applies @Matches regex', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                (0, class_validator_1.Matches)(/^[a-z]+$/),
                __metadata("design:type", String)
            ], Dto.prototype, "slug", void 0);
            const Expected = zod_1.z.object({
                slug: zod_1.z.string().regex(/^[a-z]+$/),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('chains multiple string refinements', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                (0, class_validator_1.MaxLength)(54),
                (0, class_validator_1.Matches)(/^[a-zA-Z0-9_-]*$/),
                __metadata("design:type", String)
            ], Dto.prototype, "sessionName", void 0);
            const Expected = zod_1.z.object({
                sessionName: zod_1.z
                    .string()
                    .max(54)
                    .regex(/^[a-zA-Z0-9_-]*$/),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('enums', () => {
        it('converts string enum with @IsEnum', () => {
            let Color;
            (function (Color) {
                Color["RED"] = "red";
                Color["GREEN"] = "green";
                Color["BLUE"] = "blue";
            })(Color || (Color = {}));
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsEnum)(Color),
                __metadata("design:type", String)
            ], Dto.prototype, "color", void 0);
            const Expected = zod_1.z.object({
                color: zod_1.z.nativeEnum(Color),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('converts numeric enum with @IsEnum', () => {
            let Priority;
            (function (Priority) {
                Priority[Priority["LOW"] = 1] = "LOW";
                Priority[Priority["MEDIUM"] = 2] = "MEDIUM";
                Priority[Priority["HIGH"] = 3] = "HIGH";
            })(Priority || (Priority = {}));
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsEnum)(Priority),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", Number)
            ], Dto.prototype, "priority", void 0);
            const Expected = zod_1.z.object({
                priority: zod_1.z.nativeEnum(Priority).optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('@IsIn union', () => {
        it('creates union of number literals from @IsIn', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsIn)([86400, 604800, 2592000]),
                __metadata("design:type", Number)
            ], Dto.prototype, "duration", void 0);
            const Expected = zod_1.z.object({
                duration: zod_1.z.number(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('creates union of string literals from @IsIn', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsIn)(['asc', 'desc']),
                (0, class_validator_1.IsOptional)(),
                (0, swagger_1.ApiProperty)({ default: 'desc' }),
                __metadata("design:type", String)
            ], Dto.prototype, "order", void 0);
            const Expected = zod_1.z.object({
                order: zod_1.z.string().optional().default('desc'),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('nested objects', () => {
        it('converts @ValidateNested + @Type to nested ZodObject', () => {
            class AddressDto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                (0, swagger_1.ApiProperty)({ description: 'City name' }),
                __metadata("design:type", String)
            ], AddressDto.prototype, "city", void 0);
            class Dto {
            }
            __decorate([
                (0, class_validator_1.ValidateNested)(),
                (0, class_transformer_1.Type)(() => AddressDto),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", AddressDto)
            ], Dto.prototype, "address", void 0);
            const Expected = zod_1.z.object({
                address: zod_1.z
                    .object({
                    city: zod_1.z.string().describe('City name'),
                })
                    .optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('propagates descriptions from nested DTO fields', () => {
            class AddressDto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                (0, swagger_1.ApiProperty)({ description: 'City name' }),
                __metadata("design:type", String)
            ], AddressDto.prototype, "city", void 0);
            class Dto {
            }
            __decorate([
                (0, class_validator_1.ValidateNested)(),
                (0, class_transformer_1.Type)(() => AddressDto),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", AddressDto)
            ], Dto.prototype, "address", void 0);
            const Expected = zod_1.z.object({
                address: zod_1.z
                    .object({
                    city: zod_1.z.string().describe('City name'),
                })
                    .optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('arrays', () => {
        it('converts @IsArray + @IsString({ each }) to z.array(z.string())', () => {
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsArray)(),
                (0, class_validator_1.IsString)({ each: true }),
                __metadata("design:type", Array)
            ], Dto.prototype, "tags", void 0);
            const Expected = zod_1.z.object({
                tags: zod_1.z.array(zod_1.z.string()),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('converts array of nested DTOs', () => {
            class ItemDto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                __metadata("design:type", String)
            ], ItemDto.prototype, "label", void 0);
            class Dto {
            }
            __decorate([
                (0, class_validator_1.ValidateNested)({ each: true }),
                (0, class_transformer_1.Type)(() => ItemDto),
                (0, class_validator_1.IsArray)(),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", Array)
            ], Dto.prototype, "items", void 0);
            const Expected = zod_1.z.object({
                items: zod_1.z
                    .array(zod_1.z.object({
                    label: zod_1.z.string(),
                }))
                    .optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('converts @IsArray + @IsEnum({ each }) to array of enum', () => {
            let Status;
            (function (Status) {
                Status["ACTIVE"] = "active";
                Status["INACTIVE"] = "inactive";
            })(Status || (Status = {}));
            class Dto {
            }
            __decorate([
                (0, class_validator_1.IsArray)(),
                (0, class_validator_1.IsEnum)(Status, { each: true }),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", Array)
            ], Dto.prototype, "statuses", void 0);
            const Expected = zod_1.z.object({
                statuses: zod_1.z.array(zod_1.z.nativeEnum(Status)).optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('plugin-generated fields (undecorated)', () => {
        it('handles required undecorated field', () => {
            class Dto {
                static _OPENAPI_METADATA_FACTORY() {
                    return { field: { required: true, type: () => String } };
                }
            }
            const Expected = zod_1.z.object({
                field: zod_1.z.string(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('handles optional undecorated field', () => {
            class Dto {
                static _OPENAPI_METADATA_FACTORY() {
                    return { field: { required: false, type: () => String } };
                }
            }
            const Expected = zod_1.z.object({
                field: zod_1.z.string().optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('handles optional number with default from factory', () => {
            class Dto {
                static _OPENAPI_METADATA_FACTORY() {
                    return {
                        count: { required: false, type: () => Number, default: 10 },
                    };
                }
            }
            const Expected = zod_1.z.object({
                count: zod_1.z.number().optional().default(10),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('handles optional boolean with description from factory', () => {
            class Dto {
                static _OPENAPI_METADATA_FACTORY() {
                    return {
                        verbose: {
                            required: false,
                            type: () => Boolean,
                            description: 'Enable verbose output',
                        },
                    };
                }
            }
            const Expected = zod_1.z.object({
                verbose: zod_1.z.boolean().optional().describe('Enable verbose output'),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('handles array field from factory', () => {
            class Dto {
                static _OPENAPI_METADATA_FACTORY() {
                    return { tags: { required: true, type: () => [String] } };
                }
            }
            const Expected = zod_1.z.object({
                tags: zod_1.z.array(zod_1.z.string()),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
        it('handles mix of decorated and undecorated fields', () => {
            class Dto {
                static _OPENAPI_METADATA_FACTORY() {
                    return { age: { required: false, type: () => Number } };
                }
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                __metadata("design:type", String)
            ], Dto.prototype, "name", void 0);
            const Expected = zod_1.z.object({
                name: zod_1.z.string(),
                age: zod_1.z.number().optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(Dto), Expected);
        });
    });
    describe('inheritance', () => {
        it('includes parent class fields', () => {
            class BaseDto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                (0, swagger_1.ApiProperty)({ description: 'Unique ID' }),
                __metadata("design:type", String)
            ], BaseDto.prototype, "id", void 0);
            class ChildDto extends BaseDto {
            }
            __decorate([
                (0, class_validator_1.IsNumber)(),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", Number)
            ], ChildDto.prototype, "count", void 0);
            const Expected = zod_1.z.object({
                id: zod_1.z.string().describe('Unique ID'),
                count: zod_1.z.number().optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(ChildDto), Expected);
        });
        it('inherits parent field types and descriptions', () => {
            class BaseDto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                (0, swagger_1.ApiProperty)({ description: 'Unique ID' }),
                __metadata("design:type", String)
            ], BaseDto.prototype, "id", void 0);
            class ChildDto extends BaseDto {
            }
            __decorate([
                (0, class_validator_1.IsNumber)(),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", Number)
            ], ChildDto.prototype, "count", void 0);
            const Expected = zod_1.z.object({
                id: zod_1.z.string().describe('Unique ID'),
                count: zod_1.z.number().optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(ChildDto), Expected);
        });
        it('parent required fields remain required in child', () => {
            class BaseDto {
            }
            __decorate([
                (0, class_validator_1.IsString)(),
                __metadata("design:type", String)
            ], BaseDto.prototype, "id", void 0);
            class ChildDto extends BaseDto {
            }
            __decorate([
                (0, class_validator_1.IsNumber)(),
                (0, class_validator_1.IsOptional)(),
                __metadata("design:type", Number)
            ], ChildDto.prototype, "count", void 0);
            const Expected = zod_1.z.object({
                id: zod_1.z.string(),
                count: zod_1.z.number().optional(),
            });
            expectSchemasToEqual((0, DtoToZod_1.DtoToZod)(ChildDto), Expected);
        });
    });
});
//# sourceMappingURL=DtoToZod.test.js.map