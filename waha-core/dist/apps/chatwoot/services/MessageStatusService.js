"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageStatusService = void 0;
const types_1 = require("../client/types");
const enums_dto_1 = require("../../../structures/enums.dto");
class MessageStatusService {
    constructor(mappingService, ackRepository, contactConversationService) {
        this.mappingService = mappingService;
        this.ackRepository = ackRepository;
        this.contactConversationService = contactConversationService;
    }
    async record(messageId, ack, timestamp) {
        await this.ackRepository.record(messageId, ack, timestamp);
    }
    async sync(message) {
        if (!message.parts) {
            return null;
        }
        const parts = await this.mappingService.getWhatsAppMessage(message);
        if (parts.length !== message.parts) {
            return null;
        }
        const ack = await this.ackRepository.minimumAck(parts.map((part) => part.message_id));
        if (ack === null || ack < enums_dto_1.WAMessageAck.DEVICE) {
            return null;
        }
        let status = types_1.MessageStatus.DELIVERED;
        if (ack >= enums_dto_1.WAMessageAck.READ) {
            status = types_1.MessageStatus.READ;
        }
        await this.contactConversationService
            .ConversationById(message.conversation_id)
            .updateMessageStatus(message.message_id, status);
        return status;
    }
    cleanup(removeAfter) {
        return this.ackRepository.deleteOlderThan(removeAfter);
    }
    purge() {
        return this.ackRepository.deleteAll();
    }
}
exports.MessageStatusService = MessageStatusService;
//# sourceMappingURL=MessageStatusService.js.map