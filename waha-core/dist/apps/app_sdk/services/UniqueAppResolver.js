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
exports.UniqueAppResolver = void 0;
const common_1 = require("@nestjs/common");
const AppRepository_1 = require("../storage/AppRepository");
const manager_abc_1 = require("../../../core/abc/manager.abc");
let UniqueAppResolver = class UniqueAppResolver {
    constructor(manager) {
        this.manager = manager;
    }
    async getEnabledApp(sessionName, appName) {
        const knex = this.manager.store.getWAHADatabase();
        const repository = new AppRepository_1.AppRepository(knex);
        const app = await repository.getEnabledBySessionAndApp(sessionName, appName);
        if (!app) {
            throw new common_1.NotFoundException(`App '${appName}' is not enabled for session '${sessionName}'`);
        }
        return app;
    }
    getPlugin(app, PluginClass) {
        if (!this.manager.isRunning(app.session)) {
            return null;
        }
        let session;
        try {
            session = this.manager.getSession(app.session);
        }
        catch (_a) {
            return null;
        }
        return session.plugins.get(PluginClass, app.id);
    }
};
exports.UniqueAppResolver = UniqueAppResolver;
exports.UniqueAppResolver = UniqueAppResolver = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [manager_abc_1.SessionManager])
], UniqueAppResolver);
//# sourceMappingURL=UniqueAppResolver.js.map