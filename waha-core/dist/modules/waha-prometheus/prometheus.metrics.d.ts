import { PrometheusConfigService } from '@waha/modules/waha-prometheus/prometheus.config';
import { Registry } from '@prometheus-io/client';
export interface SessionCountRow {
    name: string;
    status: string;
    engine: string;
    activityTimestampMs: number | null;
}
export declare class WahaMetrics {
    readonly registry: Registry;
    private readonly httpRequests;
    private readonly httpDuration;
    private readonly sessions;
    private readonly sessionStatus;
    private readonly sessionActivity;
    private readonly sessionStatusChange;
    private readonly messages;
    private readonly events;
    constructor(config: PrometheusConfigService);
    get contentType(): string;
    observeHttpRequest(method: string, statusCode: number, durationSeconds: number): void;
    incrementMessage(session: string, fromMe: boolean): void;
    incrementEvent(session: string, event: string): void;
    observeSessionStatusChange(session: string, timestampMs: number): void;
    setSessionCounts(rows: SessionCountRow[]): void;
    render(): Promise<string>;
}
