import { AppName } from '@waha/apps/app_sdk/apps/apps';
import { UniqueAppResolver } from '@waha/apps/app_sdk/services/UniqueAppResolver';
import { PhoneNumbersCachePurgeResponse, PhoneNumbersCacheStatsResponse, PhoneNumbersDbCacheEntry, PhoneNumbersMemoryCacheEntry } from '@waha/apps/phone-numbers/dto/cache.dto';
import { PhoneNumbersAppServiceBase } from '@waha/apps/phone-numbers/services/PhoneNumbersAppServiceBase';
import { SessionManager } from '@waha/core/abc/manager.abc';
import { LimitOffsetParams } from '@waha/structures/pagination.dto';
export declare abstract class PhoneNumbersCacheController {
    protected readonly manager: SessionManager;
    protected readonly resolver: UniqueAppResolver;
    protected readonly appService: PhoneNumbersAppServiceBase<any>;
    protected readonly appName: AppName;
    protected constructor(manager: SessionManager, resolver: UniqueAppResolver, appService: PhoneNumbersAppServiceBase<any>, appName: AppName);
    memory(session: string, query: LimitOffsetParams): Promise<PhoneNumbersMemoryCacheEntry[]>;
    db(session: string, query: LimitOffsetParams): Promise<PhoneNumbersDbCacheEntry[]>;
    stats(session: string): Promise<PhoneNumbersCacheStatsResponse>;
    purge(session: string): Promise<PhoneNumbersCachePurgeResponse>;
    private getApp;
    private repository;
}
