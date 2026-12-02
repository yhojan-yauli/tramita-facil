import type { WhatsappSession } from '@waha/core/abc/session.abc';
import { Logger } from 'pino';
export interface SessionPluginConstructor<Plugin extends SessionPlugin<Config, Deps>, Config, Deps = null> {
    new (session: WhatsappSession, logger: Logger, config: Config, deps: Deps): Plugin;
}
export interface PluginOptions<Plugin extends SessionPlugin<Config, Deps> = SessionPlugin<any, any>, Config = any, Deps = any> {
    plugin: SessionPluginConstructor<Plugin, Config, Deps>;
    config: NoInfer<Config>;
    deps: NoInfer<Deps>;
}
export declare abstract class SessionPlugin<Config = null, Deps = null> {
    readonly session: WhatsappSession;
    protected logger: Logger;
    protected config: Config;
    protected deps: Deps;
    constructor(session: WhatsappSession, logger: Logger, config: Config, deps: Deps);
    attach(): void;
    static with<Plugin extends SessionPlugin<Config, Deps>, Config, Deps = null>(this: SessionPluginConstructor<Plugin, Config, Deps>, config: NoInfer<Config>, deps: NoInfer<Deps>): PluginOptions<Plugin, Config, Deps>;
}
