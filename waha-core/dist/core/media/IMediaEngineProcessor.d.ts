interface MediaContent {
    buffer: Buffer;
    mimetype?: string;
    filename?: string;
}
interface IMediaEngineProcessor<Message> {
    hasMedia(message: Message): boolean;
    getFilename(message: Message): string | null;
    getMimetype(message: Message): string;
    getMessageId(message: Message): string;
    getChatId(message: Message): string;
    getMediaContent(message: Message): Promise<MediaContent | null>;
}
export { IMediaEngineProcessor, MediaContent };
