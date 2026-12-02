"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppBootstrapService = void 0;
const common_1 = require("@nestjs/common");
let AppBootstrapService = class AppBootstrapService {
    constructor() {
        this.hooks = [];
        this.hasRun = false;
    }
    register(...hooks) {
        if (this.hasRun) {
            throw new Error('AppBootstrapService - can not register hooks after run()');
        }
        this.hooks.push(...hooks);
    }
    run(app) {
        if (this.hasRun) {
            throw new Error('AppBootstrapService - run() has already been called');
        }
        this.hasRun = true;
        for (const hook of this.hooks) {
            hook(app);
        }
    }
};
exports.AppBootstrapService = AppBootstrapService;
exports.AppBootstrapService = AppBootstrapService = __decorate([
    (0, common_1.Injectable)()
], AppBootstrapService);
//# sourceMappingURL=AppBootstrapService.js.map