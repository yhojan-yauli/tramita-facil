import { ValidationOptions } from 'class-validator';
export declare const GROUP_MEMBER_TAG_MIN_LENGTH = 2;
export declare const GROUP_MEMBER_TAG_MAX_LENGTH = 30;
export declare function isGroupMemberTagValid(value: any): boolean;
export declare function IsGroupMemberTag(validationOptions?: ValidationOptions): (object: any, propertyName: string) => void;
