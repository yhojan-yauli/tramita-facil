import { DataStore } from '@waha/core/abc/DataStore';
import { IWPPAuthManager } from '@waha/core/engines/wpp/IWPPAuthManager';
import { WAHASessionStatus } from '@waha/structures/enums.dto';
import { LoggerBuilder } from '@waha/utils/logging';
export declare class WPPAuthFactory {
    build(store: DataStore, sessionName: string, userDataDir: string, loggerBuilder: LoggerBuilder, getStatus: () => WAHASessionStatus): Promise<IWPPAuthManager | null>;
    private buildMongo;
    private buildPsql;
    private buildManager;
    private getZipper;
}
