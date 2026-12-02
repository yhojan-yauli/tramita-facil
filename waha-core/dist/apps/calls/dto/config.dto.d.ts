export declare class CallsAppChannelConfig {
    reject: boolean;
    message?: string;
    waitBeforeDecline?: number;
    waitBeforeResponse?: number;
}
export declare class CallsAppConfig {
    dm: CallsAppChannelConfig;
    group: CallsAppChannelConfig;
}
