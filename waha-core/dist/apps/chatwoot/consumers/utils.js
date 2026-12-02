"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearContent = clearContent;
function clearContent(attachments) {
    if (!attachments) {
        return attachments;
    }
    return attachments.map((attachment) => {
        attachment = Object.assign({}, attachment);
        attachment.content = '';
        return attachment;
    });
}
//# sourceMappingURL=utils.js.map