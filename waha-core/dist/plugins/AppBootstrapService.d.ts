import { INestApplication } from '@nestjs/common';
export type AppBootstrapHook = (app: INestApplication) => void;
export declare class AppBootstrapService {
    private hooks;
    private hasRun;
    register(...hooks: AppBootstrapHook[]): void;
    run(app: INestApplication): void;
}
