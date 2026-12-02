import { MessageCappingData } from '@waha/structures/sessions.dto';
import { Logger } from 'pino';
import { Observable } from 'rxjs';
export declare class MessageCappingTracker {
    private logger;
    private capping;
    private changes;
    constructor(logger: Logger);
    get value(): MessageCappingData | null;
    get changes$(): Observable<MessageCappingData | null>;
    update(capping: MessageCappingData | null): void;
    private apply;
}
