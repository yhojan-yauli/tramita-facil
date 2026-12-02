import { HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';
export interface CheckFreeDiskSpaceOptions {
    path: string;
    thresholdBytes: number;
}
export declare class CheckFreeDiskSpaceIndicator extends HealthIndicator {
    check(key: string, options: CheckFreeDiskSpaceOptions): Promise<HealthIndicatorResult>;
}
