import { OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { PrometheusConfigService } from '@waha/modules/waha-prometheus/prometheus.config';
import { WahaMetrics } from '@waha/modules/waha-prometheus/prometheus.metrics';
export declare class EventMetricsSubscriber implements OnApplicationBootstrap, OnModuleDestroy {
    private moduleRef;
    private metrics;
    private config;
    private subscriptions;
    constructor(moduleRef: ModuleRef, metrics: WahaMetrics, config: PrometheusConfigService);
    onApplicationBootstrap(): void;
    onModuleDestroy(): void;
}
