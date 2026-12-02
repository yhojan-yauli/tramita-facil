import type { Logger as PinoLogger } from 'pino';
type WinstonLogLevel = 'error' | 'warn' | 'info' | 'http' | 'verbose' | 'debug' | 'silly';
type WinstonLogEntry = Record<string, unknown> & {
    level?: WinstonLogLevel | string;
    message?: unknown;
};
export declare class PinoWinstonAdapter {
    private readonly logger;
    constructor(logger: PinoLogger);
    log(levelOrEntry: string | WinstonLogEntry, message?: unknown, meta?: unknown): this;
    error(message: unknown, ...meta: unknown[]): this;
    warn(message: unknown, ...meta: unknown[]): this;
    info(message: unknown, ...meta: unknown[]): this;
    http(message: unknown, ...meta: unknown[]): this;
    verbose(message: unknown, ...meta: unknown[]): this;
    debug(message: unknown, ...meta: unknown[]): this;
    silly(message: unknown, ...meta: unknown[]): this;
    private write;
    private getPinoMethod;
    private normalizeMeta;
    private logWithMethod;
}
export {};
