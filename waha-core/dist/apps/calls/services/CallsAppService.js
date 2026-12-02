"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CallsAppService = void 0;
const common_1 = require("@nestjs/common");
const CallsPlugin_1 = require("./CallsPlugin");
let CallsAppService = class CallsAppService {
    validate(app) {
        void app;
        return;
    }
    async beforeCreated(app) {
        void app;
        return;
    }
    async beforeEnabled(manager, savedApp, newApp) {
        void manager;
        void savedApp;
        void newApp;
    }
    async beforeDisabled(manager, savedApp, newApp) {
        void manager;
        void savedApp;
        void newApp;
    }
    async beforeUpdated(manager, savedApp, newApp) {
        void manager;
        void savedApp;
        void newApp;
    }
    async beforeDeleted(manager, app) {
        void manager;
        void app;
    }
    async afterCreated(manager, app) {
        void manager;
        void app;
    }
    async beforeSessionDeleted(manager, app) {
        void manager;
        void app;
    }
    async purge(manager, app) {
        void manager;
        void app;
    }
    async enrich(manager, app) {
        void manager;
        void app;
    }
    plugins(app, session) {
        void session;
        return [CallsPlugin_1.CallsPlugin.with(app.config, null)];
    }
    beforeSessionStart(app, session) {
        void app;
        void session;
        return;
    }
    afterSessionStart(app, session) {
        void app;
        void session;
        return;
    }
};
exports.CallsAppService = CallsAppService;
exports.CallsAppService = CallsAppService = __decorate([
    (0, common_1.Injectable)()
], CallsAppService);
//# sourceMappingURL=CallsAppService.js.map