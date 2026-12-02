import { Zipper } from '@waha/core/engines/webjs/RemoteAuth';
export declare class StreamZipper implements Zipper {
    constructor();
    compress(path: string, archivePath: string): Promise<void>;
    uncompress(archivePath: string, path: string): Promise<void>;
}
