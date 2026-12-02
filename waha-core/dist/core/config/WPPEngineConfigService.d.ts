import { ConfigService } from '@nestjs/config';
import { WPPConfig } from '@waha/core/engines/wpp/WppConfig';
export declare class WPPEngineConfigService {
    protected configService: ConfigService;
    constructor(configService: ConfigService);
    getConfig(): WPPConfig;
    getPuppeterArgs(): string[];
}
