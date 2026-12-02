import type { SessionPlugin } from '@waha/core/abc/session.plugin';
import { WAHAEvents } from '@waha/structures/enums.dto';
import { Observable } from 'rxjs';
type EventFn = (events$: Observable<any>) => void;
export declare function PluginEvent(event: WAHAEvents): <K extends string, T extends Record<K, EventFn>>(target: T, propertyKey: K, descriptor: PropertyDescriptor) => void;
export declare function RegisterPluginEvents(plugin: SessionPlugin<any, any>): void;
export {};
