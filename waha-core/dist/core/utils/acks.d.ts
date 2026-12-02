import { WAMessageAck } from '@waha/structures/enums.dto';
export declare function StatusToAck(status: number): WAMessageAck;
export declare function AckToStatus(ack: number): number;
export declare function StatusStringToStatus(status: number | string): number;
