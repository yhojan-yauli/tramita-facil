import 'reflect-metadata';
import { z } from 'zod';
export type Constructor<T = any> = new (...args: any[]) => T;
export type DtoShape<T> = {
    [K in keyof T & string]: z.ZodType<T[K]>;
};
export declare function DtoToZod<T>(cls: Constructor<T>): z.ZodObject<DtoShape<T>>;
