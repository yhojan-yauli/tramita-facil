import { ConfigService } from '@nestjs/config';
import * as Joi from 'joi';
import { PinoLogger } from 'nestjs-pino';
export declare const SwaggerEnvSchema: Joi.ObjectSchema<any>;
export declare function isSwaggerEnabled(env: NodeJS.ProcessEnv): boolean;
export declare class SwaggerConfigService {
    protected configService: ConfigService;
    protected logger: PinoLogger;
    constructor(configService: ConfigService, logger: PinoLogger);
    get advancedConfigEnabled(): boolean;
    get credentials(): [string, string] | undefined;
    get title(): any;
    get description(): any;
    get externalDocUrl(): any;
}
