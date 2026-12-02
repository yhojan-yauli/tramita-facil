export declare class LottieConvertError extends Error {
    constructor(message: string, options?: {
        cause?: unknown;
    });
}
export declare function convertLottieZipToWebp(zipBuffer: Buffer): Promise<Buffer>;
