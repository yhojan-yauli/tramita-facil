import { ConfigService } from '@nestjs/config';
export declare function isPresenceAutoOnlineEnabled(env: NodeJS.ProcessEnv): boolean;
export declare class MaintainOnlineStatusConfigService {
    private configService;
    constructor(configService: ConfigService);
    get duration(): number;
}
