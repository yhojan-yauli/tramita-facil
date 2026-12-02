import type { WhatsappSession } from './session.abc';
import { PluginOptions, SessionPlugin } from './session.plugin';
export declare class PluginRegistry {
    private readonly session;
    private entries;
    constructor(session: WhatsappSession);
    add<Plugin extends SessionPlugin<Config, Deps>, Config, Deps = null>(options: PluginOptions<Plugin, Config, Deps>, id?: string): Plugin;
    get<Plugin extends SessionPlugin<any, any>>(PluginClass: abstract new (...args: any[]) => Plugin, id?: string): Plugin | null;
    attach(): void;
}
