import { Type } from '@nestjs/common';
import { AppName } from '@waha/apps/app_sdk/apps/apps';
import { AppOpenAPI } from '@waha/apps/app_sdk/apps/openapi';
import { IAppService } from '@waha/apps/app_sdk/services/IAppService';
export interface AppDefinition {
    plainkey: boolean;
    queue: boolean;
    migrations: boolean;
    restartOnChange: boolean;
    unique: boolean;
}
export interface AppNestJS {
    imports: any[];
    controllers: any[];
    providers: any[];
}
export interface AppModule {
    name: AppName;
    openapi: AppOpenAPI;
    definition: AppDefinition;
    nestjs: AppNestJS;
    Service: Type<IAppService>;
}
export declare function isUniqueApp(name: AppName): boolean;
export declare function findDuplicateUniqueApp(apps: Array<{
    app: AppName;
}>): AppName | null;
