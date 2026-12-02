"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextMcpResponse = TextMcpResponse;
exports.JsonMcpToolResponse = JsonMcpToolResponse;
exports.ImageMcpResponse = ImageMcpResponse;
exports.JsonMcpResponse = JsonMcpResponse;
function TextMcpResponse(text) {
    return { content: [{ type: 'text', text: text }] };
}
function JsonMcpToolResponse(value) {
    return TextMcpResponse(JSON.stringify(value));
}
function ImageMcpResponse(buffer) {
    return {
        content: [
            {
                type: 'image',
                data: buffer.toString('base64'),
                mimeType: 'image/png',
            },
        ],
    };
}
function JsonMcpResponse(uri, data) {
    return {
        contents: [
            {
                uri: uri.toString(),
                mimeType: 'application/json',
                text: JSON.stringify(data),
            },
        ],
    };
}
//# sourceMappingURL=responses.js.map