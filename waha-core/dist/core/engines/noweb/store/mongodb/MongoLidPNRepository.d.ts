import { INowebLidPNRepository, LidToPN } from '@waha/core/engines/noweb/store/INowebLidPNRepository';
import { LimitOffsetParams } from '@waha/structures/pagination.dto';
import { MongoRepository } from './MongoRepository';
export declare class MongoLidPNRepository extends MongoRepository<LidToPN> implements INowebLidPNRepository {
    saveLids(lids: LidToPN[]): Promise<void>;
    getAllLids(pagination?: LimitOffsetParams): Promise<LidToPN[]>;
    getLidsCount(): Promise<number>;
    findLidByPN(pn: string): Promise<string | null>;
    findPNByLid(lid: string): Promise<string | null>;
}
