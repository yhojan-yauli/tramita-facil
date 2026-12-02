import { UnprocessableEntityException } from '@nestjs/common';
export declare class NoLastMessageInChatException extends UnprocessableEntityException {
    constructor(chatId: string);
}
