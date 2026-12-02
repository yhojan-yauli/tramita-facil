import { PhoneNumbersMemoryCacheEntry, PhoneNumbersMemoryCacheStats } from '@waha/apps/phone-numbers/dto/cache.dto';
import { PhoneNumbersBaseConfig } from '@waha/apps/phone-numbers/dto/config.dto';
import { PhoneNumberRule } from '@waha/apps/phone-numbers/rules/PhoneNumberRule';
import { PhoneNumbersCacheRepository } from '@waha/apps/phone-numbers/storage/PhoneNumbersCacheRepository';
import { WhatsappSession } from '@waha/core/abc/session.abc';
import { SessionPlugin } from '@waha/core/abc/session.plugin';
import * as NodeCache from 'node-cache';
import { Logger } from 'pino';
export declare const NEGATIVE_CACHE_TTL_SECONDS: number;
export interface PhoneNumbersCorePluginDeps {
    repository: PhoneNumbersCacheRepository | null;
    rules: PhoneNumberRule[];
}
export declare class PhoneNumbersCorePlugin extends SessionPlugin<PhoneNumbersBaseConfig, PhoneNumbersCorePluginDeps> {
    protected memory: NodeCache;
    protected rules: PhoneNumberRule[];
    private inflight;
    constructor(session: WhatsappSession, logger: Logger, config: PhoneNumbersBaseConfig, deps: PhoneNumbersCorePluginDeps);
    resolveChatWid(wid: string, method: string): Promise<string>;
    resolveMentionWid(wid: string, method: string): Promise<string>;
    clearMemoryCache(): void;
    getMemoryCacheStats(): PhoneNumbersMemoryCacheStats;
    getMemoryCacheEntries(): PhoneNumbersMemoryCacheEntry[];
    protected lookupKnownChatId(candidates: string[]): Promise<string | null>;
    protected resolve(wid: string, validate: boolean): Promise<string>;
    private resolveViaWhatsApp;
    private lookupOnWhatsApp;
    private cacheInMemory;
    private cacheResolved;
    private getFromDb;
}
