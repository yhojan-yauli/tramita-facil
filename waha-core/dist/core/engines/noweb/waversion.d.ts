import type { WAVersion } from '@adiwajshing/baileys';
export declare function parseWaVersion(value: string): WAVersion | null;
export declare function formatWaVersion(version: WAVersion): string;
export declare function isWaVersionHigher(left: WAVersion, right: WAVersion): boolean;
