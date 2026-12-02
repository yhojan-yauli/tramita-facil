import { App } from '@waha/apps/app_sdk/dto/app.dto';
import { SessionName } from '@waha/nestjs/validation/SessionName';
import { WAHAPresenceStatus, WAHASessionStatus } from './enums.dto';
import { WebhookConfig } from './webhooks.config.dto';
export declare enum SessionExpand {
    apps = "apps"
}
export declare class SessionExpandQuery {
    expand?: SessionExpand[];
}
export declare class ListSessionsQuery extends SessionExpandQuery {
    all?: boolean;
}
export declare class SessionInfoQuery extends SessionExpandQuery {
}
export declare class ProxyConfig {
    server: string;
    username?: string;
    password?: string;
}
export declare class NowebStoreConfig {
    enabled: boolean;
    fullSync: boolean;
}
export declare class NowebConfig {
    store?: NowebStoreConfig;
    markOnline: boolean;
}
export declare class GowsStorageConfig {
    messages?: boolean | null;
    groups?: boolean | null;
    chats?: boolean | null;
    labels?: boolean | null;
    contacts?: boolean | null;
    messageSecrets?: boolean | null;
}
export declare class GowsConfig {
    storage?: GowsStorageConfig;
}
export declare class WebjsConfig {
    tagsEventsOn?: boolean;
}
export declare class IgnoreConfig {
    status?: boolean;
    groups?: boolean;
    channels?: boolean;
    broadcast?: boolean;
}
export declare class ClientSessionConfig {
    deviceName?: string;
    browserName?: string;
}
export declare class SessionConfig {
    webhooks?: WebhookConfig[];
    metadata?: Record<string, string>;
    proxy?: ProxyConfig;
    debug?: boolean;
    ignore?: IgnoreConfig;
    client?: ClientSessionConfig;
    noweb?: NowebConfig;
    gows?: GowsConfig;
    webjs?: WebjsConfig;
}
export declare class SessionDTO {
    name: string;
    status: WAHASessionStatus;
    config?: SessionConfig;
}
export declare enum ReachoutTimelockEnforcementType {
    DEFAULT = "DEFAULT",
    BIZ_QUALITY = "BIZ_QUALITY",
    BIZ_COMMERCE_VIOLATION_ADULT = "BIZ_COMMERCE_VIOLATION_ADULT",
    BIZ_COMMERCE_VIOLATION_ALCOHOL = "BIZ_COMMERCE_VIOLATION_ALCOHOL",
    BIZ_COMMERCE_VIOLATION_ANIMALS = "BIZ_COMMERCE_VIOLATION_ANIMALS",
    BIZ_COMMERCE_VIOLATION_BODY_PARTS_FLUIDS = "BIZ_COMMERCE_VIOLATION_BODY_PARTS_FLUIDS",
    BIZ_COMMERCE_VIOLATION_DATING = "BIZ_COMMERCE_VIOLATION_DATING",
    BIZ_COMMERCE_VIOLATION_DIGITAL_SERVICES_PRODUCTS = "BIZ_COMMERCE_VIOLATION_DIGITAL_SERVICES_PRODUCTS",
    BIZ_COMMERCE_VIOLATION_DRUGS = "BIZ_COMMERCE_VIOLATION_DRUGS",
    BIZ_COMMERCE_VIOLATION_DRUGS_ONLY_OTC = "BIZ_COMMERCE_VIOLATION_DRUGS_ONLY_OTC",
    BIZ_COMMERCE_VIOLATION_GAMBLING = "BIZ_COMMERCE_VIOLATION_GAMBLING",
    BIZ_COMMERCE_VIOLATION_HEALTHCARE = "BIZ_COMMERCE_VIOLATION_HEALTHCARE",
    BIZ_COMMERCE_VIOLATION_REAL_FAKE_CURRENCY = "BIZ_COMMERCE_VIOLATION_REAL_FAKE_CURRENCY",
    BIZ_COMMERCE_VIOLATION_SUPPLEMENTS = "BIZ_COMMERCE_VIOLATION_SUPPLEMENTS",
    BIZ_COMMERCE_VIOLATION_TOBACCO = "BIZ_COMMERCE_VIOLATION_TOBACCO",
    BIZ_COMMERCE_VIOLATION_VIOLENT_CONTENT = "BIZ_COMMERCE_VIOLATION_VIOLENT_CONTENT",
    BIZ_COMMERCE_VIOLATION_WEAPONS = "BIZ_COMMERCE_VIOLATION_WEAPONS",
    WEB_COMPANION_ONLY = "WEB_COMPANION_ONLY",
    RESTRICT_ALL_COMPANIONS = "RESTRICT_ALL_COMPANIONS"
}
export declare class ReachoutTimelockData {
    enforcementType: ReachoutTimelockEnforcementType;
    isActive: boolean;
    timeEnforcementEnds: number | null;
}
export declare enum MessageCappingStatus {
    NONE = "NONE",
    FIRST_WARNING = "FIRST_WARNING",
    SECOND_WARNING = "SECOND_WARNING",
    CAPPED = "CAPPED"
}
export declare class MessageCappingData {
    cappingStatus: MessageCappingStatus;
    totalQuota: number;
    usedQuota: number;
    cycleStart: number | null;
    cycleEnd: number | null;
    mvStatus: string | null;
    oteStatus: string | null;
}
export declare class MeInfo {
    id: string;
    lid?: string;
    jid?: string;
    pushName: string;
    reachoutTimelock?: ReachoutTimelockData | null;
    messageCapping?: MessageCappingData | null;
}
export declare class SessionInfo extends SessionDTO {
    me?: MeInfo;
    assignedWorker?: string;
    presence: WAHAPresenceStatus.ONLINE | WAHAPresenceStatus.OFFLINE | null;
    timestamps: {
        activity: number | null;
    };
    apps?: App[];
}
export declare class SessionDetailedInfo extends SessionInfo {
    engine?: any;
}
export { SessionName };
export declare class SessionCreateRequest {
    name: string | undefined;
    config?: SessionConfig;
    apps?: App[] | null;
    start?: boolean;
}
export declare class SessionUpdateRequest {
    config?: SessionConfig;
    apps?: App[] | null;
}
export declare class SessionLogoutAppsOptions {
    purge?: boolean;
}
export declare class SessionLogoutRequest {
    apps?: SessionLogoutAppsOptions;
}
