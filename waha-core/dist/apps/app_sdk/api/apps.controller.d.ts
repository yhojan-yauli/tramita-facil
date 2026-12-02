import { UniqueAppResolver } from '@waha/apps/app_sdk/services/UniqueAppResolver';
import { IAppsService } from '@waha/apps/app_sdk/services/IAppsService';
import { SessionManager } from '@waha/core/abc/manager.abc';
import { App } from '../dto/app.dto';
import { ListAppsQuery } from '../dto/query.dto';
export declare class AppsController {
    private appsService;
    private manager;
    private resolver;
    constructor(appsService: IAppsService, manager: SessionManager, resolver: UniqueAppResolver);
    list(query: ListAppsQuery): Promise<App[]>;
    create(app: App): Promise<App>;
    get(id: string, req: any): Promise<App>;
    update(id: string, app: App, req: any): Promise<App>;
    delete(id: string, req: any): Promise<void>;
    purge(id: string, req: any): Promise<App>;
    purgeUniqueApp(appName: string, session: string): Promise<App>;
}
