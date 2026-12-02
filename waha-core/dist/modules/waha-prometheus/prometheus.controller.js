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
exports.PrometheusController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prometheus_config_1 = require("./prometheus.config");
const prometheus_metrics_1 = require("./prometheus.metrics");
const prometheus_sessions_collector_1 = require("./prometheus.sessions.collector");
let PrometheusController = class PrometheusController {
    constructor(metrics, collector) {
        this.metrics = metrics;
        this.collector = collector;
    }
    async get(response) {
        await this.collector.collect();
        const body = await this.metrics.render();
        response.set('Content-Type', this.metrics.contentType);
        response.send(body);
    }
};
exports.PrometheusController = PrometheusController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.Header)('Cache-Control', 'no-store'),
    (0, swagger_1.ApiOperation)({
        summary: 'Prometheus metrics',
        description: 'Prometheus text exposition format. ' +
            'Enable with WAHA_PROMETHEUS_ENABLED=True, configure with WAHA_PROMETHEUS_* environment variables.',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PrometheusController.prototype, "get", null);
exports.PrometheusController = PrometheusController = __decorate([
    (0, common_1.Controller)((0, prometheus_config_1.getPrometheusPath)()),
    (0, swagger_1.ApiTags)('🔍 Observability'),
    __metadata("design:paramtypes", [prometheus_metrics_1.WahaMetrics,
        prometheus_sessions_collector_1.SessionMetricsCollector])
], PrometheusController);
//# sourceMappingURL=prometheus.controller.js.map