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
exports.SessionService = void 0;
const common_1 = require("@nestjs/common");
const unprocessable_entity_exception_1 = require("@nestjs/common/exceptions/unprocessable-entity.exception");
const IAppsService_1 = require("../../apps/app_sdk/services/IAppsService");
const ids_1 = require("../../utils/ids");
const manager_abc_1 = require("../abc/manager.abc");
let SessionService = class SessionService {
    constructor(manager, appsService) {
        this.manager = manager;
        this.appsService = appsService;
    }
    async getSessions(all) {
        return this.manager.getSessions(all);
    }
    async expandSessionApps(sessions) {
        for (const session of sessions) {
            session.apps = await this.appsService.list(this.manager, session.name);
        }
    }
    async getSession(name) {
        const session = await this.manager.getSessionInfo(name);
        if (!session) {
            throw new common_1.NotFoundException('Session not found');
        }
        return session;
    }
    getSessionMe(session) {
        return session.getSessionMeInfo();
    }
    async createSession(request) {
        const name = request.name || (0, ids_1.generatePrefixedId)('session');
        await this.manager.withLock(name, async () => {
            if (await this.manager.exists(name)) {
                throw new unprocessable_entity_exception_1.UnprocessableEntityException(`Session '${name}' already exists. Use PUT to update it.`);
            }
            await this.manager.upsert(name, request.config);
            if (request.apps) {
                await this.appsService.syncSessionApps(this.manager, name, request.apps);
            }
            if (request.start) {
                await this.manager.assign(name);
                await this.manager.start(name);
            }
        });
        const session = await this.manager.getSessionInfo(name);
        if (request.apps) {
            session.apps = await this.appsService.list(this.manager, name);
        }
        return session;
    }
    async updateSession(name, request) {
        await this.manager.withLock(name, async () => {
            if (!(await this.manager.exists(name))) {
                throw new common_1.NotFoundException('Session not found');
            }
            const isRunning = this.manager.isRunning(name);
            await this.manager.stop(name, true);
            await this.manager.upsert(name, request.config);
            if (request.apps) {
                await this.appsService.syncSessionApps(this.manager, name, request.apps);
            }
            if (isRunning) {
                await this.manager.start(name);
            }
        });
        const session = await this.manager.getSessionInfo(name);
        if (request.apps) {
            session.apps = await this.appsService.list(this.manager, name);
        }
        return session;
    }
    async deleteSession(name) {
        await this.manager.withLock(name, async () => {
            await this.manager.unassign(name);
            await this.manager.unpair(name);
            await this.manager.stop(name, true);
            await this.manager.logout(name);
            await this.manager.delete(name);
        });
    }
    async startSession(name) {
        await this.manager.withLock(name, async () => {
            if (!(await this.manager.exists(name))) {
                throw new common_1.NotFoundException('Session not found');
            }
            await this.manager.assign(name);
            await this.manager.start(name);
        });
        return this.manager.getSessionInfo(name);
    }
    async stopSession(name) {
        await this.manager.withLock(name, async () => {
            await this.manager.unassign(name);
            await this.manager.stop(name, false);
        });
        return this.manager.getSessionInfo(name);
    }
    async logoutSession(name, request) {
        await this.manager.withLock(name, async () => {
            var _a;
            if (!(await this.manager.exists(name))) {
                throw new common_1.NotFoundException('Session not found');
            }
            const isRunning = this.manager.isRunning(name);
            await this.manager.unpair(name);
            await this.manager.stop(name, true);
            await this.manager.logout(name);
            if (((_a = request === null || request === void 0 ? void 0 : request.apps) === null || _a === void 0 ? void 0 : _a.purge) === true) {
                await this.appsService.purgeBySession(this.manager, name);
            }
            if (isRunning) {
                await this.manager.start(name);
            }
        });
        return this.manager.getSessionInfo(name);
    }
    async restartSession(name) {
        await this.manager.restart(name);
        return this.manager.getSessionInfo(name);
    }
    isSessionRunning(name) {
        return this.manager.isRunning(name);
    }
    async upsertAndStartSession(name, config) {
        return this.manager.withLock(name, async () => {
            await this.manager.upsert(name, config);
            await this.manager.assign(name);
            return this.manager.start(name);
        });
    }
};
exports.SessionService = SessionService;
exports.SessionService = SessionService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(IAppsService_1.AppsService)),
    __metadata("design:paramtypes", [manager_abc_1.SessionManager, Object])
], SessionService);
//# sourceMappingURL=SessionService.js.map