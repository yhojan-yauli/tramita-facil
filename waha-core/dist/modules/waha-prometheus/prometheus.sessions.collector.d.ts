import { ModuleRef } from '@nestjs/core';
import { WahaMetrics } from '@waha/modules/waha-prometheus/prometheus.metrics';
export declare class SessionMetricsCollector {
    private moduleRef;
    private metrics;
    private manager;
    constructor(moduleRef: ModuleRef, metrics: WahaMetrics);
    private getManager;
    collect(): Promise<void>;
}
