export declare enum WAJSPresenceChatStateType {
    AVAILABLE = "available",
    UNAVAILABLE = "unavailable",
    TYPING = "typing",
    RECORDING_AUDIO = "recording_audio"
}
export interface WebJSPresence {
    participant: string;
    lastSeen?: number;
    state: WAJSPresenceChatStateType;
}
export interface WebJSPresenceUpdate {
    id: string;
    presences: WebJSPresence[];
}
export interface WebJSGroupMemberTag {
    group: string;
    participant: string;
    pn: string | null;
    tag: string | null;
    timestamp: number;
}
