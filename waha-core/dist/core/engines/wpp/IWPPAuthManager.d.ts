export interface IWPPAuthManager {
    beforeStart(): Promise<void>;
    afterConnected(): Promise<void>;
    stop(): Promise<void>;
}
