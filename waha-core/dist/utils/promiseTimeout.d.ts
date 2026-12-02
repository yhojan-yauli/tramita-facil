export declare class TimeoutError extends Error {
}
export declare const promiseTimeout: (ms: number, promise: Promise<any>) => Promise<any>;
export declare function sleep(ms: number): Promise<unknown>;
export declare function waitUntil(condition: () => Promise<boolean>, everyMs: number, timeoutMs: number): Promise<boolean>;
export declare class LongTimeout {
    private callback;
    private static readonly MAX_DELAY;
    private timeout?;
    private unrefed;
    constructor(callback: () => void, delayMs: number);
    private schedule;
    unref(): LongTimeout;
    clear(): void;
}
export declare function setLongTimeout(callback: () => void, delayMs: number): LongTimeout;
