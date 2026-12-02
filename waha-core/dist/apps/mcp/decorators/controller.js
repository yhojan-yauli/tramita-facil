"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.McpController = void 0;
const responses_1 = require("../responses");
class McpController {
    constructor(api) {
        this.api = api;
    }
    async request(config) {
        const requestConfig = Object.assign({}, config);
        requestConfig.validateStatus = () => true;
        const response = await this.api.request(requestConfig);
        return response;
    }
    async textRequest(config) {
        const response = await this.request(config);
        const responseText = typeof response.data === 'string'
            ? response.data
            : JSON.stringify(response.data);
        return (0, responses_1.TextMcpResponse)(JSON.stringify({ status: response.status, response: responseText }));
    }
    async imageRequest(url) {
        const response = await this.api.request({
            method: 'GET',
            url: url,
            responseType: 'arraybuffer',
        });
        return (0, responses_1.ImageMcpResponse)(Buffer.from(response.data));
    }
    async scopedApiKey(url, session) {
        var _a, _b;
        const response = await this.request({
            method: 'POST',
            url: url,
            data: { session: session },
        });
        if (response.status >= 200 && response.status < 300) {
            return (_b = (_a = response.data) === null || _a === void 0 ? void 0 : _a.key) !== null && _b !== void 0 ? _b : null;
        }
        return null;
    }
    async mediaApiKey(session) {
        return this.scopedApiKey('/api/keys/media', session);
    }
    async controlApiKey(session) {
        return this.scopedApiKey('/api/keys/control', session);
    }
}
exports.McpController = McpController;
//# sourceMappingURL=controller.js.map