"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoLastMessageInChatException = void 0;
const common_1 = require("@nestjs/common");
class NoLastMessageInChatException extends common_1.UnprocessableEntityException {
    constructor(chatId) {
        super(`No recent message found in chat '${chatId}' to modify it. ` +
            'Enable NOWEB store with "config.noweb.store.full_sync=True" when starting a new session, ' +
            'or wait for a message in the chat and try again. ' +
            'Read more: https://waha.devlike.pro/docs/engines/noweb#store');
    }
}
exports.NoLastMessageInChatException = NoLastMessageInChatException;
//# sourceMappingURL=noweb.exceptions.js.map