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
exports.PhoneNumbersCorePlugin = exports.NEGATIVE_CACHE_TTL_SECONDS = void 0;
const common_1 = require("@nestjs/common");
const config_dto_1 = require("../dto/config.dto");
const phone_1 = require("../utils/phone");
const session_abc_1 = require("../../../core/abc/session.abc");
const session_plugin_1 = require("../../../core/abc/session.plugin");
const session_plugin_hooks_1 = require("../../../core/abc/session.plugin.hooks");
const IsDuration_1 = require("../../../nestjs/validation/IsDuration");
const ms = require("ms");
const NodeCache = require("node-cache");
const SKIP_METHODS = new Set(['checkNumberStatus', 'findLIDByPhoneNumber']);
const SEND_METHODS = new Set([
    'sendText',
    'sendImage',
    'sendFile',
    'sendVideo',
    'sendVoice',
    'sendMedia',
    'sendPoll',
    'sendList',
    'sendButtons',
    'sendButtonsReply',
    'sendContactVCard',
    'sendLocation',
    'sendLinkPreview',
    'sendLinkCustomPreview',
    'sendEvent',
    'reply',
    'forwardMessage',
]);
const NOT_FOUND = '';
exports.NEGATIVE_CACHE_TTL_SECONDS = 10 * 60;
class PhoneNumbersCorePlugin extends session_plugin_1.SessionPlugin {
    constructor(session, logger, config, deps) {
        var _a, _b;
        super(session, logger, config, deps);
        this.inflight = new Map();
        const memoryTtlMs = (_b = (0, IsDuration_1.parseDurationMs)((_a = config === null || config === void 0 ? void 0 : config.cache) === null || _a === void 0 ? void 0 : _a.memoryTtl)) !== null && _b !== void 0 ? _b : ms(config_dto_1.DEFAULT_MEMORY_TTL);
        this.memory = new NodeCache({
            stdTTL: Math.floor(memoryTtlMs / 1000),
        });
        this.rules = deps.rules;
    }
    async resolveChatWid(wid, method) {
        if (SKIP_METHODS.has(method)) {
            return wid;
        }
        return await this.resolve(wid, SEND_METHODS.has(method));
    }
    async resolveMentionWid(wid, method) {
        if (SKIP_METHODS.has(method)) {
            return wid;
        }
        try {
            return await this.resolve(wid, SEND_METHODS.has(method));
        }
        catch (error) {
            this.logger.warn(`Could not resolve mention '${wid}', using as-is: ${error}`);
            return wid;
        }
    }
    clearMemoryCache() {
        this.memory.flushAll();
    }
    getMemoryCacheStats() {
        return { total: this.memory.keys().length };
    }
    getMemoryCacheEntries() {
        const entries = [];
        for (const key of this.memory.keys().sort()) {
            const chatId = this.memory.get(key);
            if (chatId === undefined) {
                continue;
            }
            const expiresAtMs = this.memory.getTtl(key);
            entries.push({
                key: key,
                chatId: chatId,
                expiresAt: expiresAtMs ? new Date(expiresAtMs) : null,
            });
        }
        return entries;
    }
    async lookupKnownChatId(candidates) {
        void candidates;
        return null;
    }
    async resolve(wid, validate) {
        const withSuffix = (0, session_abc_1.ensureSuffix)(wid);
        if ((0, phone_1.shouldSkipPhoneNormalization)(withSuffix)) {
            return withSuffix;
        }
        const digits = (0, phone_1.extractPhoneDigits)(withSuffix);
        const rule = this.rules.find((r) => r.matches(digits));
        if (!rule) {
            return withSuffix;
        }
        const resolution = rule.resolve(digits);
        if (!resolution) {
            if (validate) {
                throw new common_1.UnprocessableEntityException(`Invalid phone number '${withSuffix}'.`);
            }
            return withSuffix;
        }
        const candidates = resolution.candidates;
        const fallback = (0, session_abc_1.ensureSuffix)(resolution.fallback);
        if (candidates.length === 0) {
            if (fallback !== withSuffix) {
                this.cacheInMemory(digits, [], fallback);
            }
            return fallback;
        }
        const cached = this.memory.get(digits);
        if (cached !== undefined) {
            if (cached === NOT_FOUND) {
                if (validate) {
                    throw new common_1.UnprocessableEntityException(`Phone number '${withSuffix}' does not exist on WhatsApp.`);
                }
                return withSuffix;
            }
            return cached;
        }
        const fromDb = await this.getFromDb(digits);
        if (fromDb) {
            this.cacheInMemory(digits, candidates, fromDb);
            return fromDb;
        }
        const fromStore = await this.lookupKnownChatId(candidates);
        if (fromStore) {
            await this.cacheResolved(digits, candidates, fromStore);
            this.logger.debug(`'${withSuffix}' resolved locally to '${fromStore}' (no WhatsApp lookup).`);
            return fromStore;
        }
        if (!validate) {
            return withSuffix;
        }
        if (this.config.lookup === false) {
            return withSuffix;
        }
        return await this.resolveViaWhatsApp(digits, withSuffix, candidates, fallback);
    }
    resolveViaWhatsApp(digits, withSuffix, candidates, fallback) {
        const key = cacheKeys(digits, candidates).sort().join('|');
        const inflight = this.inflight.get(key);
        if (inflight) {
            return inflight;
        }
        const promise = this.lookupOnWhatsApp(digits, withSuffix, candidates, fallback).finally(() => this.inflight.delete(key));
        this.inflight.set(key, promise);
        return promise;
    }
    async lookupOnWhatsApp(digits, withSuffix, candidates, fallback) {
        this.logger.debug(`'${withSuffix}' not found locally, performing WhatsApp lookup for: ${candidates.join(', ')}`);
        let lookupFailed = false;
        for (const candidate of candidates) {
            let result;
            try {
                result = await this.session.checkNumberStatus({
                    phone: candidate,
                    session: this.session.name,
                });
            }
            catch (error) {
                lookupFailed = true;
                this.logger.warn(`Failed to verify phone number candidate '${candidate}': ${error}`);
                continue;
            }
            const chatId = (result === null || result === void 0 ? void 0 : result.pn) || (result === null || result === void 0 ? void 0 : result.chatId);
            if ((result === null || result === void 0 ? void 0 : result.numberExists) && chatId) {
                await this.cacheResolved(digits, candidates, chatId);
                return chatId;
            }
        }
        if (lookupFailed) {
            this.logger.warn(`Could not validate phone number '${withSuffix}', sending as-is. Tried: ${candidates.join(', ')}`);
            return withSuffix;
        }
        if (this.config.strict) {
            this.cacheInMemory(digits, candidates, NOT_FOUND, exports.NEGATIVE_CACHE_TTL_SECONDS);
            throw new common_1.UnprocessableEntityException(`Phone number '${withSuffix}' does not exist on WhatsApp. Tried: ${candidates.join(', ')}`);
        }
        this.cacheInMemory(digits, candidates, fallback, exports.NEGATIVE_CACHE_TTL_SECONDS);
        this.logger.warn(`Phone number '${withSuffix}' not found on WhatsApp, sending '${fallback}'. Tried: ${candidates.join(', ')}`);
        return fallback;
    }
    cacheInMemory(digits, candidates, chatId, ttl) {
        for (const key of cacheKeys(digits, candidates)) {
            this.memory.set(key, chatId, ttl);
        }
    }
    async cacheResolved(digits, candidates, chatId) {
        this.cacheInMemory(digits, candidates, chatId);
        if (!this.deps.repository) {
            return;
        }
        try {
            const keys = cacheKeys(digits, candidates);
            await this.deps.repository.setMany(keys, chatId, true, new Date());
        }
        catch (error) {
            this.logger.warn(`Failed to persist phone number resolution for '${digits}': ${error}`);
        }
    }
    async getFromDb(digits) {
        var _a;
        if (!this.deps.repository) {
            return null;
        }
        try {
            const entry = await this.deps.repository.get(digits);
            return (_a = entry === null || entry === void 0 ? void 0 : entry.chatId) !== null && _a !== void 0 ? _a : null;
        }
        catch (error) {
            this.logger.warn(`Failed to read phone number cache for '${digits}': ${error}`);
            return null;
        }
    }
}
exports.PhoneNumbersCorePlugin = PhoneNumbersCorePlugin;
__decorate([
    (0, session_plugin_hooks_1.PluginHook)((hooks) => hooks.wid.chat),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], PhoneNumbersCorePlugin.prototype, "resolveChatWid", null);
__decorate([
    (0, session_plugin_hooks_1.PluginHook)((hooks) => hooks.wid.mention),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], PhoneNumbersCorePlugin.prototype, "resolveMentionWid", null);
function cacheKeys(digits, candidates) {
    return [...new Set([digits, ...candidates])];
}
//# sourceMappingURL=PhoneNumbersCorePlugin.js.map