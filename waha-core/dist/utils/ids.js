"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePrefixedId = generatePrefixedId;
exports.generateSecret = generateSecret;
const crypto = require("crypto");
const ulid_1 = require("ulid");
function generatePrefixedId(prefix) {
    return `${prefix}_${(0, ulid_1.ulid)().toLowerCase()}`;
}
const SECRET_CHARS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
function generateSecret(length = 32) {
    const bytes = crypto.randomBytes(length);
    let secret = '';
    for (let i = 0; i < length; i += 1) {
        secret += SECRET_CHARS[bytes[i % bytes.length] % SECRET_CHARS.length];
    }
    return secret;
}
//# sourceMappingURL=ids.js.map