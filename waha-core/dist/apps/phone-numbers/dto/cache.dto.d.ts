export declare class PhoneNumbersMemoryCacheEntry {
    key: string;
    chatId: string;
    expiresAt: Date | null;
}
export declare class PhoneNumbersDbCacheEntry {
    id: number;
    key: string;
    chatId: string;
    verified: boolean;
    resolvedAt: Date;
}
export declare class PhoneNumbersMemoryCacheStats {
    total: number;
}
export declare class PhoneNumbersDbCacheStats {
    total: number;
    verified: number;
}
export declare class PhoneNumbersCacheStatsResponse {
    memory: PhoneNumbersMemoryCacheStats | null;
    db: PhoneNumbersDbCacheStats | null;
}
export declare class PhoneNumbersCachePurgeResponse {
    deleted: number;
}
