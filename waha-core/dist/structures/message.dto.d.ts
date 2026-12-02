import { WAMedia } from '@waha/structures/media.dto';
export declare class ReplyToMessage {
    id: string;
    participant?: string;
    body?: string;
    hasMedia: boolean;
    media?: WAMedia;
    _data?: any;
}
