import { AppName } from '@waha/apps/app_sdk/apps/apps';
export declare class App<T = any> {
    id: string;
    session: string;
    app: AppName;
    enabled?: boolean;
    config: T;
}
