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
exports.EventMetricsSubscriber = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const manager_abc_1 = require("../../core/abc/manager.abc");
const prometheus_config_1 = require("./prometheus.config");
const prometheus_metrics_1 = require("./prometheus.metrics");
const enums_dto_1 = require("../../structures/enums.dto");
let EventMetricsSubscriber = class EventMetricsSubscriber {
    constructor(moduleRef, metrics, config) {
        this.moduleRef = moduleRef;
        this.metrics = metrics;
        this.config = config;
        this.subscriptions = [];
    }
    onApplicationBootstrap() {
        const manager = this.moduleRef.get(manager_abc_1.SessionManager, { strict: false });
        for (const eventName of this.config.events) {
            this.subscriptions.push(manager.getSessionEvent('*', eventName).subscribe((event) => {
                var _a;
                const session = event === null || event === void 0 ? void 0 : event.session;
                if (!session) {
                    return;
                }
                this.metrics.incrementEvent(session, eventName);
                const fromMe = (_a = event === null || event === void 0 ? void 0 : event.payload) === null || _a === void 0 ? void 0 : _a.fromMe;
                if (eventName === enums_dto_1.WAHAEvents.MESSAGE_ANY &&
                    typeof fromMe === 'boolean') {
                    this.metrics.incrementMessage(session, fromMe);
                }
            }));
        }
        this.subscriptions.push(manager
            .getSessionEvent('*', enums_dto_1.WAHAEvents.SESSION_STATUS)
            .subscribe((event) => {
            var _a;
            const session = event === null || event === void 0 ? void 0 : event.session;
            if (!session) {
                return;
            }
            const timestampMs = (_a = event.timestamp) !== null && _a !== void 0 ? _a : Date.now();
            this.metrics.observeSessionStatusChange(session, timestampMs);
        }));
    }
    onModuleDestroy() {
        for (const subscription of this.subscriptions) {
            subscription.unsubscribe();
        }
        this.subscriptions = [];
    }
};
exports.EventMetricsSubscriber = EventMetricsSubscriber;
exports.EventMetricsSubscriber = EventMetricsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.ModuleRef,
        prometheus_metrics_1.WahaMetrics,
        prometheus_config_1.PrometheusConfigService])
], EventMetricsSubscriber);
//# sourceMappingURL=prometheus.events.subscriber.js.map