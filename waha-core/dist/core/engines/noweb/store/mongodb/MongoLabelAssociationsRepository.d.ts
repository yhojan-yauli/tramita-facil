import type { LabelAssociation } from '@adiwajshing/baileys/lib/Types/LabelAssociation';
import { ILabelAssociationRepository } from '@waha/core/engines/noweb/store/ILabelAssociationsRepository';
import { MongoRepository } from '@waha/core/engines/noweb/store/mongodb/MongoRepository';
import { LabelAssociationType } from '@waha/core/engines/noweb/labels/LabelAssociationType';
export declare class MongoLabelAssociationsRepository extends MongoRepository<LabelAssociation> implements ILabelAssociationRepository {
    deleteOne(association: LabelAssociation): Promise<void>;
    deleteByLabelId(labelId: string): Promise<void>;
    getAssociationsByLabelId(labelId: string, type: LabelAssociationType): Promise<LabelAssociation[]>;
    getAssociationsByChatId(chatId: string): Promise<LabelAssociation[]>;
}
