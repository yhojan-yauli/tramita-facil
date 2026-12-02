import * as Joi from 'joi';
import { PinoLogger } from 'nestjs-pino';
export declare const DashboardEnvSchema: Joi.ObjectSchema<any>;
export declare function isDashboardEnabled(env: NodeJS.ProcessEnv): boolean;
export declare function getDashboardUri(): string;
export declare class DashboardConfigService {
    protected logger: PinoLogger;
    dashboardUri: string;
    constructor(logger: PinoLogger);
    get credentials(): [string, string] | null;
}
