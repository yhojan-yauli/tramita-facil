import { DIContainer } from '@waha/apps/chatwoot/di/DIContainer';
import { SessionManager } from '@waha/core/abc/manager.abc';
import { RMutexService } from '@waha/modules/rmutex/rmutex.service';
import { Job } from 'bullmq';
import { PinoLogger } from 'nestjs-pino';
import { TKey } from '@waha/apps/chatwoot/i18n/templates';
import { ChatWootScheduledConsumer } from './base';
export declare class CheckVersionConsumer extends ChatWootScheduledConsumer {
    constructor(manager: SessionManager, log: PinoLogger, rmutex: RMutexService);
    protected ErrorHeaderKey(): TKey;
    protected Process(container: DIContainer, job: Job): Promise<any>;
    private fetchLatestVersion;
}
