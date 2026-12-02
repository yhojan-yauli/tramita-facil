import type { WhatsappSession } from '@waha/core/abc/session.abc';
import { PluginOptions } from '@waha/core/abc/session.plugin';
import { SessionPluginsProvider } from '@waha/plugins/SessionPluginsService';
export declare class MessageSourcePluginsProvider implements SessionPluginsProvider {
    plugins(session: WhatsappSession): PluginOptions[];
}
