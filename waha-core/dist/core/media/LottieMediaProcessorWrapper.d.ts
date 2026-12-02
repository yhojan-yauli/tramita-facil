import { IMediaEngineProcessor, MediaContent } from '@waha/core/media/IMediaEngineProcessor';
export declare class LottieMediaProcessorWrapper implements IMediaEngineProcessor<any> {
    private inner;
    private logger;
    constructor(inner: IMediaEngineProcessor<any>, logger: any);
    hasMedia(msg: any): boolean;
    getChatId(msg: any): string;
    getMessageId(msg: any): string;
    getMimetype(msg: any): string;
    getFilename(msg: any): string | null;
    getMediaContent(msg: any): Promise<MediaContent | null>;
}
