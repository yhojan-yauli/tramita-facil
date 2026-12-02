interface Logger {
    debug: (obj: object, msg?: string) => void;
}
export declare function killProcessesByPatterns(patterns: string[], signal?: NodeJS.Signals, logger?: Logger): Promise<void>;
export {};
