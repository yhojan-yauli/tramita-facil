import { AppEnv } from '@waha/apps/app_sdk/env';
import { AppModule } from '@waha/apps/app_sdk/apps/definition';
declare class AppRuntimeConfigC {
    private apps;
    private constructor();
    static FromEnv(env: typeof AppEnv): AppRuntimeConfigC;
    Enabled(): boolean;
    GetApps(): AppModule[];
    GetAppsWithMigration(): AppModule[];
    GetAppsRequiringPlainKey(): AppModule[];
    GetAppsRequiringQueue(): AppModule[];
    HasApp(name: string): boolean;
    HasAppsRequiringPlainKey(): boolean;
    HasAppsRequiringQueue(): boolean;
}
export declare const AppRuntimeConfig: AppRuntimeConfigC;
export {};
