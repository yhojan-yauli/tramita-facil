import { ReachoutTimelockData } from '@waha/structures/sessions.dto';
import { Logger } from 'pino';
import { Observable } from 'rxjs';
export declare class ReachoutTimelockTracker {
    private logger;
    private timelock;
    private timeout?;
    private changes;
    constructor(logger: Logger);
    get value(): ReachoutTimelockData | null;
    get changes$(): Observable<ReachoutTimelockData | null>;
    update(timelock: ReachoutTimelockData | null): void;
    stop(): void;
    private expire;
    private apply;
}
