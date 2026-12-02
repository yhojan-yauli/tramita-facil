import { WahaMetrics } from '@waha/modules/waha-prometheus/prometheus.metrics';
import { SessionMetricsCollector } from '@waha/modules/waha-prometheus/prometheus.sessions.collector';
import { Response } from 'express';
export declare class PrometheusController {
    private metrics;
    private collector;
    constructor(metrics: WahaMetrics, collector: SessionMetricsCollector);
    get(response: Response): Promise<void>;
}
