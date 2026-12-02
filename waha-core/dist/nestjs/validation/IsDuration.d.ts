import { ValidationOptions } from 'class-validator';
export declare function parseDurationMs(value: any): number | null;
export declare function IsDuration(validationOptions?: ValidationOptions): (object: any, propertyName: string) => void;
