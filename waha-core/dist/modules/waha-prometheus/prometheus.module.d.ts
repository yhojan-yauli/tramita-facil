import { MiddlewareConsumer, NestModule } from '@nestjs/common';
import { PrometheusConfigService } from '@waha/modules/waha-prometheus/prometheus.config';
import { HttpPathsService } from '@waha/plugins/HttpPathsService';
export declare class PrometheusModule implements NestModule {
    private config;
    constructor(config: PrometheusConfigService, httpPaths: HttpPathsService);
    configure(consumer: MiddlewareConsumer): void;
}
