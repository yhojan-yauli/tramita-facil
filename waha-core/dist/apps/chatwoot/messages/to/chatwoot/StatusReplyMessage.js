"use strict";
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusReplyMessage = void 0;
const templates_1 = require("../../../i18n/templates");
const markdown_1 = require("./utils/markdown");
const waha_1 = require("../../../waha");
const const_1 = require("../../../../../core/engines/const");
const TextMessage_1 = require("./TextMessage");
const text_1 = require("./utils/text");
const esm_1 = require("../../../../../vendor/esm");
const mime = require('mime-types');
class StatusReplyMessage extends TextMessage_1.TextMessage {
    constructor(locale, logger, waha, job, session) {
        super(locale, logger, waha, job);
        this.session = session;
    }
    async convert(payload, protoMessage) {
        var _a, _b, _c, _d, _e;
        if (!((_a = payload.replyTo) === null || _a === void 0 ? void 0 : _a.id)) {
            return null;
        }
        if (!waha_1.EngineHelper.IsReplyToStatus(payload, protoMessage)) {
            return null;
        }
        let attachments = [];
        const quoted = this.getStatusQuotedMessageInfo(payload);
        let wamessage = null;
        if (attachments.length === 0 && payload.replyTo.media) {
            const extension = mime.extension(payload.replyTo.media.mimetype);
            payload.replyTo.media.filename = `status-message.${extension}`;
            const quotedAttachments = await super.getAttachments(payload.replyTo);
            attachments = [...attachments, ...quotedAttachments];
        }
        if (attachments.length == 0) {
            wamessage = await this.fetchStatusMessage(quoted.id);
            if ((_b = wamessage === null || wamessage === void 0 ? void 0 : wamessage.media) === null || _b === void 0 ? void 0 : _b.url) {
                const extension = mime.extension(wamessage.media.mimetype);
                wamessage.media.filename = `status-message.${extension}`;
                const quotedAttachments = await super.getAttachments(wamessage);
                attachments = [...attachments, ...quotedAttachments];
            }
        }
        if (attachments.length == 0) {
            const replyData = payload.replyTo._data;
            const quotedMedia = waha_1.EngineHelper.ExtractQuotedMedia(replyData);
            if (quotedMedia) {
                const attachment = await this.downloadQuotedMediaAttachment(quotedMedia);
                if (attachment) {
                    attachments.push(attachment);
                }
            }
        }
        const msg = await super.convert(payload, protoMessage);
        msg.attachments = [...attachments, ...msg.attachments];
        const quotedText = (_d = (_c = quoted.text) !== null && _c !== void 0 ? _c : wamessage === null || wamessage === void 0 ? void 0 : wamessage.body) !== null && _d !== void 0 ? _d : (_e = payload.replyTo) === null || _e === void 0 ? void 0 : _e.body;
        if ((0, text_1.isEmptyString)(quotedText) &&
            (0, text_1.isEmptyString)(msg.content) &&
            attachments.length === 0) {
            return null;
        }
        msg.content = this.locale.r(templates_1.TKey.WA_TO_CW_MESSAGE_STATUS_REPLY, {
            type: quoted.type,
            quotedText: (0, markdown_1.WhatsappToMarkdown)(quotedText),
            content: msg.content,
        });
        return msg;
    }
    getStatusQuotedMessageInfo(payload) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        const replyData = payload.replyTo._data;
        const imageMessage = (replyData === null || replyData === void 0 ? void 0 : replyData.imageMessage) || this.getWebjsMediaData(replyData, 'image');
        if (imageMessage) {
            return {
                data: replyData,
                id: payload.replyTo.id,
                type: 'image',
                text: (_b = (_a = imageMessage.caption) !== null && _a !== void 0 ? _a : payload.replyTo.body) !== null && _b !== void 0 ? _b : replyData === null || replyData === void 0 ? void 0 : replyData.body,
            };
        }
        const videoMessage = (replyData === null || replyData === void 0 ? void 0 : replyData.videoMessage) || this.getWebjsMediaData(replyData, 'video');
        if (videoMessage) {
            return {
                data: replyData,
                id: payload.replyTo.id,
                type: 'video',
                text: (_d = (_c = videoMessage.caption) !== null && _c !== void 0 ? _c : payload.replyTo.body) !== null && _d !== void 0 ? _d : replyData === null || replyData === void 0 ? void 0 : replyData.body,
            };
        }
        const audioMessage = (replyData === null || replyData === void 0 ? void 0 : replyData.audioMessage) || this.getWebjsMediaData(replyData, 'audio');
        if (audioMessage) {
            return {
                data: replyData,
                id: payload.replyTo.id,
                type: 'audio',
                text: (_f = (_e = audioMessage.caption) !== null && _e !== void 0 ? _e : payload.replyTo.body) !== null && _f !== void 0 ? _f : replyData === null || replyData === void 0 ? void 0 : replyData.body,
            };
        }
        const quotedText = (_k = (_j = (_h = (_g = replyData === null || replyData === void 0 ? void 0 : replyData.extendedTextMessage) === null || _g === void 0 ? void 0 : _g.text) !== null && _h !== void 0 ? _h : replyData === null || replyData === void 0 ? void 0 : replyData.conversation) !== null && _j !== void 0 ? _j : payload.replyTo.body) !== null && _k !== void 0 ? _k : replyData === null || replyData === void 0 ? void 0 : replyData.body;
        return {
            data: replyData,
            id: payload.replyTo.id,
            type: quotedText ? 'text' : 'unknown',
            text: quotedText,
        };
    }
    getWebjsMediaData(replyData, expectedKind) {
        var _a;
        if (!replyData) {
            return null;
        }
        const kind = (_a = replyData.kind) !== null && _a !== void 0 ? _a : replyData.type;
        if (kind !== expectedKind) {
            return null;
        }
        return replyData;
    }
    async downloadQuotedMediaAttachment(quotedMedia) {
        var _a, e_1, _b, _c;
        try {
            const decrypt = !!quotedMedia.mediaKey;
            const mediaKeyBuffer = decrypt
                ? Buffer.from(quotedMedia.mediaKey, 'base64')
                : undefined;
            const stream = await esm_1.default.b.downloadContentFromMessage({
                mediaKey: mediaKeyBuffer,
                directPath: quotedMedia.directPath,
                url: quotedMedia.url,
            }, quotedMedia.mediaType, {}, decrypt);
            const chunks = [];
            try {
                for (var _d = true, stream_1 = __asyncValues(stream), stream_1_1; stream_1_1 = await stream_1.next(), _a = stream_1_1.done, !_a; _d = true) {
                    _c = stream_1_1.value;
                    _d = false;
                    const chunk = _c;
                    chunks.push(chunk);
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (!_d && !_a && (_b = stream_1.return)) await _b.call(stream_1);
                }
                finally { if (e_1) throw e_1.error; }
            }
            const buffer = Buffer.concat(chunks);
            const extension = mime.extension(quotedMedia.mimetype);
            const filename = `status-message.${extension}`;
            return {
                content: buffer.toString('base64'),
                filename: filename,
                encoding: 'base64',
            };
        }
        catch (error) {
            this.logger.warn('Failed to download quoted status media directly');
            this.logger.debug(error);
            return null;
        }
    }
    async fetchStatusMessage(replyMessageId) {
        try {
            const quotedMessage = await this.session.getMessageById(const_1.Jid.BROADCAST, replyMessageId, true);
            return quotedMessage || null;
        }
        catch (error) {
            this.logger.warn(`Failed to fetch original status message '${replyMessageId}'`);
            this.logger.debug(error);
            return null;
        }
    }
}
exports.StatusReplyMessage = StatusReplyMessage;
//# sourceMappingURL=StatusReplyMessage.js.map