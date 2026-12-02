import { NestMiddleware } from '@nestjs/common';
import { WahaMetrics } from '@waha/modules/waha-prometheus/prometheus.metrics';
import { HttpPathsService } from '@waha/plugins/HttpPathsService';
import { NextFunction, Request, Response } from 'express';
export declare class HttpMetricsMiddleware implements NestMiddleware {
    private metrics;
    private httpPaths;
    constructor(metrics: WahaMetrics, httpPaths: HttpPathsService);
    use(req: Request, res: Response, next: NextFunction): void;
}
