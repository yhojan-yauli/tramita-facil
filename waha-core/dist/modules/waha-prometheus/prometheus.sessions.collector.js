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
exports.SessionMetricsCollector = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const manager_abc_1 = require("../../core/abc/manager.abc");
const prometheus_metrics_1 = require("./prometheus.metrics");
const version_1 = require("../../version");
let SessionMetricsCollector = class SessionMetricsCollector {
    constructor(moduleRef, metrics) {
        this.moduleRef = moduleRef;
        this.metrics = metrics;
        this.manager = null;
    }
    getManager() {
        if (!this.manager) {
            this.manager = this.moduleRef.get(manager_abc_1.SessionManager, { strict: false });
        }
        return this.manager;
    }
    async collect() {
        var _a, _b;
        const manager = this.getManager();
        const sessions = await manager.getSessions(true);
        const rows = [];
        for (const info of sessions) {
            let engine;
            try {
                engine = String(manager.getSession(info.name).engine);
            }
            catch (_c) {
                engine = String((0, version_1.getEngineName)());
            }
            rows.push({
                name: info.name,
                status: String(info.status),
                engine: engine,
                activityTimestampMs: (_b = (_a = info.timestamps) === null || _a === void 0 ? void 0 : _a.activity) !== null && _b !== void 0 ? _b : null,
            });
        }
        this.metrics.setSessionCounts(rows);
    }
};
exports.SessionMetricsCollector = SessionMetricsCollector;
exports.SessionMetricsCollector = SessionMetricsCollector = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.ModuleRef,
        prometheus_metrics_1.WahaMetrics])
], SessionMetricsCollector);
//# sourceMappingURL=prometheus.sessions.collector.js.map