import { SessionHooks } from '@waha/core/abc/session.hooks';
import type { SessionPlugin } from '@waha/core/abc/session.plugin';
export declare enum TapType {
    Auto = "auto",
    Sync = "sync",
    Promise = "promise"
}
export interface HookTapOptions {
    before?: string;
    stage?: number;
    type?: TapType;
}
type HookFn<H> = H extends {
    tap(options: any, fn: (...args: infer A) => infer R): void;
} ? (...args: A) => R | Promise<R> : never;
type TapableHook = {
    tap(options: any, fn: any): void;
};
export declare function PluginHook<H extends TapableHook>(selector: (hooks: SessionHooks) => H, options?: HookTapOptions): <K extends string, T extends Record<K, HookFn<H>>>(target: T, propertyKey: K, descriptor: PropertyDescriptor) => void;
export declare function RegisterPluginHooks(plugin: SessionPlugin<any, any>): void;
export {};
