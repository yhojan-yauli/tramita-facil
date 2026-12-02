import { SessionPlugin } from '@waha/core/abc/session.plugin';
export declare class WidToJIDPlugin extends SessionPlugin {
    toJID(wid: string): string;
}
