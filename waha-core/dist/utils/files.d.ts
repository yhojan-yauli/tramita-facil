export declare function fileExists(filepath: string): Promise<boolean>;
export declare function detectMimetype(buffer: Buffer, fallback?: string): Promise<string>;
export declare function safeJoin(base: string, input: string): string;
