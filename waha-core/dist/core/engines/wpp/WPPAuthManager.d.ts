import { IWPPAuthManager } from '@waha/core/engines/wpp/IWPPAuthManager';
import { WAHASessionStatus } from '@waha/structures/enums.dto';
import { Logger } from 'pino';
import { Zipper } from '../webjs/RemoteAuth';
import { WPPStore } from './WPPStore';
export declare class WPPAuthManager implements IWPPAuthManager {
    private readonly store;
    private readonly sessionName;
    private readonly userDataDir;
    private readonly zipper;
    private readonly logger;
    private readonly getStatus;
    private readonly backupIntervalMs;
    private backupRunner;
    constructor(store: WPPStore, sessionName: string, userDataDir: string, zipper: Zipper, logger: Logger, getStatus: () => WAHASessionStatus, backupIntervalMs?: number);
    beforeStart(): Promise<void>;
    afterConnected(): Promise<void>;
    saveSnapshot(): Promise<void>;
    stop(): Promise<void>;
    private deleteMetadata;
    private removeSingletonFiles;
    private removePathSilently;
    private getTempDir;
    private getZipPath;
}
