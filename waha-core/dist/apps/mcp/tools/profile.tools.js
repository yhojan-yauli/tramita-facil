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
exports.ProfileTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const profile_zod_1 = require("./profile.zod");
class ProfileTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async get({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/profile`,
        });
    }
    async setName(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/profile/name`,
            data: body,
        });
    }
    async setStatus(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/profile/status`,
            data: body,
        });
    }
    async setPicture(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'PUT',
            url: `/api/${session}/profile/picture`,
            data: body,
        });
    }
    async deletePicture({ session }) {
        return this.textRequest({
            method: 'DELETE',
            url: `/api/${session}/profile/picture`,
        });
    }
}
exports.ProfileTools = ProfileTools;
__decorate([
    (0, tool_1.Tool)('profile-get', {
        title: 'Get my profile',
        description: 'Get the profile info (id, name, picture) for the session account',
        inputSchema: profile_zod_1.ProfileSessionInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileTools.prototype, "get", null);
__decorate([
    (0, tool_1.Tool)('profile-set-name', {
        title: 'Set profile name',
        description: 'Update the display name for the session account',
        inputSchema: profile_zod_1.ProfileNameInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileTools.prototype, "setName", null);
__decorate([
    (0, tool_1.Tool)('profile-set-status', {
        title: 'Set profile status',
        description: 'Update the "About" / status text for the session account',
        inputSchema: profile_zod_1.ProfileStatusInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileTools.prototype, "setStatus", null);
__decorate([
    (0, tool_1.Tool)('profile-set-picture', {
        title: 'Set profile picture',
        description: 'Update the profile picture for the session account',
        inputSchema: profile_zod_1.ProfilePictureInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileTools.prototype, "setPicture", null);
__decorate([
    (0, tool_1.Tool)('profile-delete-picture', {
        title: 'Delete profile picture',
        description: 'Remove the profile picture for the session account',
        inputSchema: profile_zod_1.ProfileSessionInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileTools.prototype, "deletePicture", null);
//# sourceMappingURL=profile.tools.js.map