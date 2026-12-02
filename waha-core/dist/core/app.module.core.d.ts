import { INestApplication, MiddlewareConsumer } from '@nestjs/common';
import { Provider } from '@nestjs/common/interfaces/modules/provider.interface';
import { HttpPathsService } from '@waha/plugins/HttpPathsService';
import { Logger } from 'pino';
import { WhatsappConfigService } from '../config.service';
export declare const IMPORTS_CORE: any[];
export declare const IMPORTS: any[];
export declare const CONTROLLERS: any[];
export declare const PROVIDERS_BASE: Provider[];
export declare const PROVIDERS: Provider[];
export declare class AppModuleCore {
    protected config: WhatsappConfigService;
    private httpPaths;
    startTimestamp: number;
    constructor(config: WhatsappConfigService, httpPaths: HttpPathsService);
    static getHttpsOptions(logger: Logger): {
        key: NonSharedBuffer;
        cert: NonSharedBuffer;
        ca: NonSharedBuffer;
    };
    static appReady(app: INestApplication, logger: Logger): void;
    configure(consumer: MiddlewareConsumer): void;
}
