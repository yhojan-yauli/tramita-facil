import { IMediaEngineProcessor } from '@waha/core/media/IMediaEngineProcessor';
import { WAMedia } from '@waha/structures/media.dto';
export interface MediaDownloadOptions {
    download: boolean;
    mimetypes: string[];
}
export interface IMediaManager {
    processMedia<Message>(processor: IMediaEngineProcessor<Message>, message: Message, options: MediaDownloadOptions): Promise<WAMedia | null>;
    close(): void;
}
