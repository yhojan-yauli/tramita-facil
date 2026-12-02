import { AppDB } from '@waha/apps/app_sdk/storage/types';
import { SessionManager } from '@waha/core/abc/manager.abc';
import { SessionPlugin } from '@waha/core/abc/session.plugin';
export declare class UniqueAppResolver {
    private readonly manager;
    constructor(manager: SessionManager);
    getEnabledApp(sessionName: string, appName: string): Promise<AppDB>;
    getPlugin<Plugin extends SessionPlugin<any, any>>(app: AppDB, PluginClass: abstract new (...args: any[]) => Plugin): Plugin | null;
}
