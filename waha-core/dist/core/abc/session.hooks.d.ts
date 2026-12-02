import { MessageSource } from '@waha/structures/responses.dto';
import { SessionInfo } from '@waha/structures/sessions.dto';
import { AsyncSeriesBailHook, AsyncSeriesHook, AsyncSeriesWaterfallHook, SyncHook } from 'tapable';
export declare const Stage: {
    FIRST: number;
    LAST: number;
};
export declare class SessionHooks {
    readonly activity: AsyncSeriesHook<[string], import("tapable").UnsetAdditionalOptions>;
    readonly session: Readonly<{
        info: AsyncSeriesWaterfallHook<[SessionInfo], SessionInfo, import("tapable").UnsetAdditionalOptions>;
    }>;
    readonly wid: Readonly<{
        chat: AsyncSeriesWaterfallHook<[string, string], string, import("tapable").UnsetAdditionalOptions>;
        mention: AsyncSeriesWaterfallHook<[string, string], string, import("tapable").UnsetAdditionalOptions>;
    }>;
    readonly message: Readonly<{
        sent: SyncHook<[string], void, import("tapable").UnsetAdditionalOptions>;
        source: AsyncSeriesBailHook<[string], MessageSource, import("tapable").UnsetAdditionalOptions>;
    }>;
}
