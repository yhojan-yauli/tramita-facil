import { Logger } from 'pino';
export declare class GowsSubprocess {
    private logger;
    readonly path: string;
    readonly socket: string;
    readonly pprof: boolean;
    private checkIntervalMs;
    private readyDelayMs;
    private stopTimeoutMs;
    private readyText;
    private child;
    private ready;
    private stdoutBuffer;
    constructor(logger: Logger, path: string, socket: string, pprof?: boolean);
    start(onExit: (code: number | null, signal: NodeJS.Signals | null) => void): void;
    private handleStdout;
    private checkReady;
    waitWhenReady(timeout: number): Promise<void>;
    stop(): Promise<void>;
    private log;
}
