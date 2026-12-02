import type { Label } from '@adiwajshing/baileys/lib/Types/Label';
import { ILabelsRepository } from '@waha/core/engines/noweb/store/ILabelsRepository';
import { NOWEBPsqlKVRepository } from './NOWEBPsqlKVRepository';
export declare class PsqlLabelsRepository extends NOWEBPsqlKVRepository<Label> implements ILabelsRepository {
    get schema(): import("../../../../storage/Schema").Schema;
}
