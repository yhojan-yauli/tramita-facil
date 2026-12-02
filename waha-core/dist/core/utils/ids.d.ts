import type { WAMessageKey } from '@adiwajshing/baileys';
import { MessageId } from '@wppconnect-team/wppconnect';
export declare function parseMessageIdSerialized(messageId: string, soft?: boolean): WAMessageKey;
export declare function SerializeMessageKey(key: WAMessageKey): string;
export declare function SerializeMsgKey(key: string | MessageId): string;
export declare function Deserialized(value: string | {
    _serialized: string;
} | any): string | null;
