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
exports.LidTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const lids_zod_1 = require("./lids.zod");
class LidTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async getAll(_a) {
        var { session } = _a, query = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/lids`,
            params: query,
        });
    }
    async count({ session }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/lids/count`,
        });
    }
    async findPNByLid({ session, lid }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/lids/${lid}`,
        });
    }
    async findLidByPN({ session, phoneNumber, }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/lids/pn/${phoneNumber}`,
        });
    }
}
exports.LidTools = LidTools;
__decorate([
    (0, tool_1.Tool)('lids-get-all', {
        title: 'Get all LIDs',
        description: 'LIDs (Linked IDs) are anonymous identifiers WhatsApp assigns to contacts in some regions instead of phone numbers. ' +
            'Get all known LID-to-phone-number mappings for a session.',
        inputSchema: lids_zod_1.LidsListInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LidTools.prototype, "getAll", null);
__decorate([
    (0, tool_1.Tool)('lids-count', {
        title: 'Count LIDs',
        description: 'Get the number of known LIDs for a session',
        inputSchema: lids_zod_1.LidsSessionInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LidTools.prototype, "count", null);
__decorate([
    (0, tool_1.Tool)('lids-find-pn-by-lid', {
        title: 'Find phone number by LID',
        description: 'Look up the phone number (chat ID) for a given LID',
        inputSchema: lids_zod_1.LidInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LidTools.prototype, "findPNByLid", null);
__decorate([
    (0, tool_1.Tool)('lids-find-lid-by-pn', {
        title: 'Find LID by phone number',
        description: 'Look up the LID for a given phone number / chat ID',
        inputSchema: lids_zod_1.PhoneNumberInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LidTools.prototype, "findLidByPN", null);
//# sourceMappingURL=lids.tools.js.map