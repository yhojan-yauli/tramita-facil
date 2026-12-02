import { ConfigService } from '@nestjs/config';
import { NowebConfig } from '@waha/core/engines/noweb/session.noweb.core';
import { PinoLogger } from 'nestjs-pino';
export declare enum WAVersionAutoMode {
    WEB = "auto-web",
    BAILEYS = "auto-baileys"
}
export declare class NowebEngineConfigService {
    protected configService: ConfigService;
    protected logger: PinoLogger;
    private config;
    constructor(configService: ConfigService, logger: PinoLogger);
    getConfig(): Promise<NowebConfig>;
    private resolveWaVersion;
}
