import { Zipper } from '@waha/core/engines/webjs/RemoteAuth';
export declare class ZipUnzipZipper implements Zipper {
    compress(dirPath: string, archivePath: string): Promise<void>;
    uncompress(archivePath: string, dirPath: string): Promise<void>;
}
