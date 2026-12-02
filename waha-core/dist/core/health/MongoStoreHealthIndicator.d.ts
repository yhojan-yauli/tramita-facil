import { HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';
import { MongoStore } from '../storage/mongo/MongoStore';
export interface MongoStoreHealthIndicatorOptions {
    timeout: number;
}
export declare class MongoStoreHealthIndicator extends HealthIndicator {
    constructor();
    private ping;
    check(key: string, mongo: MongoStore, options: MongoStoreHealthIndicatorOptions): Promise<HealthIndicatorResult>;
}
