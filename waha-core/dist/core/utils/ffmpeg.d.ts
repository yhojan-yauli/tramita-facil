import { Logger } from 'pino';
import { IMediaConverter } from '@waha/core/media/IMediaConverter';
interface ICommand {
    get input(): string | null;
    get output(): string | null;
    spawn(cwd: string, logger: Logger): Promise<void>;
}
declare class Ffmpeg implements IMediaConverter {
    private logger;
    private readonly tmpdir;
    private VoiceCleanupMp3;
    private VoiceConvertToOGG;
    private VoiceCleanOpustags;
    private OpustagsHelp;
    private WhatsAppVoice;
    private WhatsAppVideo;
    constructor(session: string, logger: Logger);
    protected process(cmd: ICommand, content: Buffer): Promise<Buffer>;
    voice(content: Buffer): Promise<Buffer>;
    video(content: Buffer): Promise<Buffer>;
}
export { Ffmpeg };
