export declare class LabelBody {
    name: string;
    colorHex?: string;
    color?: number;
    toDTO(): LabelDTO;
}
export declare class LabelDTO {
    name: string;
    color: number;
}
export declare class Label {
    id: string;
    name: string;
    color: number;
    colorHex: string;
    type?: number;
    isActive?: boolean;
    static toHex(color: number): string;
}
export declare enum LabelListType {
    NONE = 0,
    UNREAD = 1,
    GROUPS = 2,
    FAVORITES = 3,
    PREDEFINED = 4,
    CUSTOM = 5,
    COMMUNITY = 6,
    SERVER_ASSIGNED = 7,
    DRAFTED = 8,
    AI_HANDOFF = 9,
    CHANNELS = 10,
    AI_RESPONDING = 11,
    ARCHIVED = 12,
    LOCKED = 13,
    INVITES = 14,
    THIRD_PARTY = 15,
    LEAD = 16,
    MENTIONS_AND_REPLIES = 17,
    REQUESTS = 18,
    BUSINESS = 19,
    ONE_ON_ONE = 20
}
export declare class LabelID {
    id: string;
}
export declare class SetLabelsRequest {
    labels: LabelID[];
}
export declare class LabelChatAssociation {
    labelId: string;
    label: Label | null;
    chatId: string;
}
