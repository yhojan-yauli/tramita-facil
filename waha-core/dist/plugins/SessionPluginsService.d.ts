import type { WhatsappSession } from '@waha/core/abc/session.abc';
import { PluginOptions } from '@waha/core/abc/session.plugin';
export interface SessionPluginsProvider {
    plugins(session: WhatsappSession): PluginOptions[];
}
export declare class SessionPluginsService {
    private providers;
    register(provider: SessionPluginsProvider): void;
    plugins(session: WhatsappSession): PluginOptions[];
}
