import { Observable } from 'rxjs';
import { EnginePayload } from '@waha/structures/webhooks.dto';
export declare function fromWppCallback(event: string, fn: (callback: (...args: any[]) => void) => {
    dispose: () => void;
}): Observable<EnginePayload>;
