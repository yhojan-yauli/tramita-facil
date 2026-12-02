import type { SignalDataSet, SignalDataTypeMap, SignalKeyStore } from '@adiwajshing/baileys';
import { LidToPhoneNumber } from '@waha/structures/lids.dto';
import { Subject } from 'rxjs';
export declare class LidMappingKeyStore implements SignalKeyStore {
    private keys;
    readonly lids$: Subject<LidToPhoneNumber[]>;
    constructor(keys: SignalKeyStore);
    get<T extends keyof SignalDataTypeMap>(type: T, ids: string[]): {
        [id: string]: SignalDataTypeMap[T];
    } | Promise<{
        [id: string]: SignalDataTypeMap[T];
    }>;
    set(data: SignalDataSet): Promise<void>;
    clear(): void | Promise<void>;
}
