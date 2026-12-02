import type { WhatsappSession } from '@waha/core/abc/session.abc';
import { PluginOptions } from '@waha/core/abc/session.plugin';
import { SessionPluginsProvider } from '@waha/plugins/SessionPluginsService';
export declare function isJidEngine(env: NodeJS.ProcessEnv): boolean;
export declare class WidJIDPluginsProvider implements SessionPluginsProvider {
    plugins(session: WhatsappSession): PluginOptions[];
}
