import { ContactConversationService } from '@waha/apps/chatwoot/client/ContactConversationService';
import { MessageStatus } from '@waha/apps/chatwoot/client/types';
import { MessageMappingService } from '@waha/apps/chatwoot/storage/MessageMappingService';
import { WhatsAppAckRepository } from '@waha/apps/chatwoot/storage/WhatsAppAckRepository';
import { ChatwootMessage } from '@waha/apps/chatwoot/storage/types';
import { WAMessageAck } from '@waha/structures/enums.dto';
export type ChatwootMessageStatusKey = Pick<ChatwootMessage, 'conversation_id' | 'message_id' | 'parts'>;
export declare class MessageStatusService {
    private readonly mappingService;
    private readonly ackRepository;
    private readonly contactConversationService;
    constructor(mappingService: MessageMappingService, ackRepository: WhatsAppAckRepository, contactConversationService: ContactConversationService);
    record(messageId: string, ack: WAMessageAck, timestamp: Date): Promise<void>;
    sync(message: ChatwootMessageStatusKey): Promise<MessageStatus | null>;
    cleanup(removeAfter: Date): Promise<number>;
    purge(): Promise<number>;
}
