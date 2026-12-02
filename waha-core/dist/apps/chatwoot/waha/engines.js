"use strict";
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncGenerator = (this && this.__asyncGenerator) || function (thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
    function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
    function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EngineHelper = void 0;
const lodash = require("lodash");
const enums_dto_1 = require("../../../structures/enums.dto");
const version_1 = require("../../../version");
const const_1 = require("../../../core/engines/const");
const jids_1 = require("../../../core/utils/jids");
const ids_1 = require("../../../core/utils/ids");
const pwa_1 = require("../../../core/utils/pwa");
class NOWEBHelper {
    ChatID(message) {
        return message.from;
    }
    PhoneNumber(message) {
        var _a;
        const key = (_a = message._data) === null || _a === void 0 ? void 0 : _a.key;
        if (!key) {
            return null;
        }
        const jids = (0, jids_1.jidsFromKey)(key);
        return pnChatIdOrNull(jids === null || jids === void 0 ? void 0 : jids.pn);
    }
    CallChatID(call) {
        return call.from;
    }
    IsReplyToStatus(message, protoMessage) {
        var _a;
        void message;
        return ((_a = (0, pwa_1.getContextInfo)(protoMessage)) === null || _a === void 0 ? void 0 : _a.remoteJid) === const_1.Jid.BROADCAST;
    }
    WhatsAppMessageKeys(message) {
        const timestamp = parseInt(message.messageTimestamp) * 1000;
        return {
            timestamp: new Date(timestamp),
            from_me: message.key.fromMe,
            chat_id: (0, jids_1.toCusFormat)(message.key.remoteJid),
            message_id: message.key.id,
            participant: message.key.participant,
        };
    }
    IterateMessages(messages) {
        return messages;
    }
    FilterChatIdsForMessages(chats) {
        return preferPnChats(chats);
    }
    ContactIsMy(contact) {
        return true;
    }
    SupportsAllChatForMessage() {
        return true;
    }
    ExtractQuotedMedia(replyData) {
        return extractProtoQuotedMedia(replyData);
    }
}
class GOWSHelper {
    ChatID(message) {
        return message.from;
    }
    PhoneNumber(message) {
        var _a;
        const info = (_a = message._data) === null || _a === void 0 ? void 0 : _a.Info;
        if (!info) {
            return null;
        }
        let pn;
        if (info.IsFromMe) {
            pn = info.RecipientAlt || null;
        }
        else {
            pn = info.SenderAlt || null;
        }
        return pnChatIdOrNull(pn);
    }
    CallChatID(call) {
        var _a;
        return ((_a = call._data) === null || _a === void 0 ? void 0 : _a.CallCreator) || call.from;
    }
    IsReplyToStatus(message, protoMessage) {
        var _a;
        void message;
        return ((_a = (0, pwa_1.getContextInfo)(protoMessage)) === null || _a === void 0 ? void 0 : _a.remoteJid) === const_1.Jid.BROADCAST;
    }
    WhatsAppMessageKeys(message) {
        const Info = message._data.Info;
        const timestamp = new Date(Info.Timestamp).getTime();
        return {
            timestamp: new Date(timestamp),
            from_me: Info.IsFromMe,
            chat_id: (0, jids_1.toCusFormat)(Info.Chat),
            message_id: Info.ID,
            participant: Info.Sender ? (0, jids_1.toCusFormat)(Info.Sender) : null,
        };
    }
    IterateMessages(messages) {
        return messages;
    }
    FilterChatIdsForMessages(chats) {
        return preferPnChats(chats);
    }
    SupportsAllChatForMessage() {
        return true;
    }
    ContactIsMy(contact) {
        return true;
    }
    ExtractQuotedMedia(replyData) {
        return extractProtoQuotedMedia(replyData, true);
    }
}
class WEBJSHelper {
    ChatID(message) {
        var _a, _b;
        return ((_b = (_a = message._data) === null || _a === void 0 ? void 0 : _a.id) === null || _b === void 0 ? void 0 : _b.remote) || message.from;
    }
    PhoneNumber(message) {
        void message;
        return null;
    }
    CallChatID(call) {
        return call.from;
    }
    IsReplyToStatus(message, protoMessage) {
        var _a;
        void protoMessage;
        return ((_a = message._data) === null || _a === void 0 ? void 0 : _a.quotedRemoteJid) === const_1.Jid.BROADCAST;
    }
    WhatsAppMessageKeys(message) {
        return {
            timestamp: new Date(message.timestamp * 1000),
            from_me: message.fromMe,
            chat_id: message.id.remote,
            message_id: message.id.id,
            participant: message.author || null,
        };
    }
    IterateMessages(messages) {
        return __asyncGenerator(this, arguments, function* IterateMessages_1() {
            var _a, e_1, _b, _c;
            const buffer = [];
            try {
                for (var _d = true, messages_1 = __asyncValues(messages), messages_1_1; messages_1_1 = yield __await(messages_1.next()), _a = messages_1_1.done, !_a; _d = true) {
                    _c = messages_1_1.value;
                    _d = false;
                    const message = _c;
                    buffer.push(message);
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (!_d && !_a && (_b = messages_1.return)) yield __await(_b.call(messages_1));
                }
                finally { if (e_1) throw e_1.error; }
            }
            const sorted = lodash.sortBy(buffer, (item) => item.timestamp);
            for (const message of sorted) {
                yield yield __await(message);
            }
        });
    }
    FilterChatIdsForMessages(chats) {
        return preferPnChats(chats);
    }
    SupportsAllChatForMessage() {
        return false;
    }
    ContactIsMy(contact) {
        return contact.isMyContact;
    }
    ExtractQuotedMedia(replyData) {
        return extractBrowserQuotedMedia(replyData);
    }
}
class WPPHelper {
    ChatID(message) {
        return (0, jids_1.toCusFormat)((0, ids_1.parseMessageIdSerialized)(message.id).remoteJid);
    }
    PhoneNumber(message) {
        void message;
        return null;
    }
    CallChatID(call) {
        return call.from;
    }
    IsReplyToStatus(message, protoMessage) {
        var _a;
        void protoMessage;
        return ((_a = message._data) === null || _a === void 0 ? void 0 : _a.quotedRemoteJid) === const_1.Jid.BROADCAST;
    }
    WhatsAppMessageKeys(message) {
        const parsed = (0, ids_1.parseMessageIdSerialized)(message.id);
        return {
            timestamp: new Date(message.timestamp * 1000),
            from_me: parsed.fromMe,
            chat_id: (0, jids_1.toCusFormat)(parsed.remoteJid),
            message_id: parsed.id,
            participant: message.author || null,
        };
    }
    IterateMessages(messages) {
        return __asyncGenerator(this, arguments, function* IterateMessages_2() {
            var _a, e_2, _b, _c;
            const buffer = [];
            try {
                for (var _d = true, messages_2 = __asyncValues(messages), messages_2_1; messages_2_1 = yield __await(messages_2.next()), _a = messages_2_1.done, !_a; _d = true) {
                    _c = messages_2_1.value;
                    _d = false;
                    const message = _c;
                    buffer.push(message);
                }
            }
            catch (e_2_1) { e_2 = { error: e_2_1 }; }
            finally {
                try {
                    if (!_d && !_a && (_b = messages_2.return)) yield __await(_b.call(messages_2));
                }
                finally { if (e_2) throw e_2.error; }
            }
            const sorted = lodash.sortBy(buffer, (item) => item.timestamp);
            for (const message of sorted) {
                yield yield __await(message);
            }
        });
    }
    FilterChatIdsForMessages(chats) {
        return preferPnChats(chats);
    }
    SupportsAllChatForMessage() {
        return false;
    }
    ContactIsMy(contact) {
        return contact.isMyContact;
    }
    ExtractQuotedMedia(replyData) {
        return extractBrowserQuotedMedia(replyData);
    }
}
let engineHelper;
switch ((0, version_1.getEngineName)()) {
    case enums_dto_1.WAHAEngine.NOWEB:
        engineHelper = new NOWEBHelper();
        break;
    case enums_dto_1.WAHAEngine.GOWS:
        engineHelper = new GOWSHelper();
        break;
    case enums_dto_1.WAHAEngine.WEBJS:
        engineHelper = new WEBJSHelper();
        break;
    case enums_dto_1.WAHAEngine.WPP:
        engineHelper = new WPPHelper();
        break;
    default:
        engineHelper = new WEBJSHelper();
}
exports.EngineHelper = engineHelper;
function extractProtoQuotedMedia(replyData, capitalUrl = false) {
    var _a;
    if (!replyData) {
        return null;
    }
    const mediaTypes = [
        ['imageMessage', 'image'],
        ['videoMessage', 'video'],
        ['audioMessage', 'audio'],
    ];
    for (const [key, mediaType] of mediaTypes) {
        const msg = replyData[key];
        if (!msg) {
            continue;
        }
        const url = capitalUrl ? (_a = msg.URL) !== null && _a !== void 0 ? _a : msg.url : msg.url;
        const directPath = msg.directPath;
        const mimetype = msg.mimetype;
        if (!directPath || !mimetype) {
            continue;
        }
        return {
            url: url,
            directPath: directPath,
            mediaKey: msg.mediaKey,
            mimetype: mimetype,
            mediaType: mediaType,
        };
    }
    return null;
}
function extractBrowserQuotedMedia(replyData) {
    var _a;
    if (!replyData) {
        return null;
    }
    const kind = (_a = replyData.kind) !== null && _a !== void 0 ? _a : replyData.type;
    if (kind !== 'image' && kind !== 'video' && kind !== 'audio') {
        return null;
    }
    const directPath = replyData.directPath;
    const mimetype = replyData.mimetype;
    if (!directPath || !mimetype) {
        return null;
    }
    return {
        url: replyData.deprecatedMms3Url,
        directPath: directPath,
        mediaKey: replyData.mediaKey,
        mimetype: mimetype,
        mediaType: kind,
    };
}
function pnChatIdOrNull(pn) {
    if (!pn) {
        return null;
    }
    const chatId = (0, jids_1.toCusFormat)(pn);
    if ((0, jids_1.isPnUser)(chatId)) {
        return chatId;
    }
    return null;
}
function preferPnChats(chats) {
    const unique = lodash.uniq(chats !== null && chats !== void 0 ? chats : []);
    const hasPn = unique.some(jids_1.isPnUser);
    const hasLid = unique.some(jids_1.isLidUser);
    if (hasPn && hasLid) {
        return unique.filter(jids_1.isPnUser);
    }
    return unique;
}
//# sourceMappingURL=engines.js.map