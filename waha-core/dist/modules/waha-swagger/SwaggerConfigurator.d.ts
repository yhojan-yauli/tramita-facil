import { INestApplication } from '@nestjs/common';
import { SwaggerConfigService } from '@waha/modules/waha-swagger/swagger.config';
export declare class SwaggerConfigurator {
    protected app: INestApplication;
    protected config: SwaggerConfigService;
    constructor(app: INestApplication);
    get title(): any;
    get description(): any;
    get externalDocUrl(): any;
    configure(webhooks: any[]): void;
    private configureWebhooks;
    setUpAuth(credentials: [string, string]): void;
}
