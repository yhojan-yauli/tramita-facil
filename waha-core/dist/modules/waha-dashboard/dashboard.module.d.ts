import { MiddlewareConsumer, NestModule } from '@nestjs/common';
import { DashboardConfigService } from '@waha/modules/waha-dashboard/dashboard.config';
import { HttpPathsService } from '@waha/plugins/HttpPathsService';
export declare class DashboardModule implements NestModule {
    private config;
    constructor(config: DashboardConfigService, httpPaths: HttpPathsService);
    configure(consumer: MiddlewareConsumer): void;
}
