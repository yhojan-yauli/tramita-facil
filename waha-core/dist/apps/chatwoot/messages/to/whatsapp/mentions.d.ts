export interface ParsedMentions {
    text: string;
    mentions?: string[];
}
export declare function parseMentionsFromText(text: string | null | undefined): ParsedMentions;
