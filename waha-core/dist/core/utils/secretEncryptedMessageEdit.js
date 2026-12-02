"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jidToNonAD = jidToNonAD;
exports.getOrigSenderJidForMsgSecret = getOrigSenderJidForMsgSecret;
exports.generateMsgSecretKeyForMessageEdit = generateMsgSecretKeyForMessageEdit;
exports.decryptSecretEncryptedMessageEditProto = decryptSecretEncryptedMessageEditProto;
const baileys_1 = require("@adiwajshing/baileys");
const ENC_SECRET_MESSAGE_EDIT = 'Message Edit';
function jidToNonAD(jid) {
    if (!jid || !jid.includes('@')) {
        return jid;
    }
    const [user, server] = jid.split('@', 2);
    return `${user.split(':')[0]}@${server || ''}`;
}
function getOrigSenderJidForMsgSecret(editMessageInfo, targetMessageKey) {
    const chat = editMessageInfo.Chat || '';
    const server = chat.includes('@') ? chat.split('@')[1] : '';
    const sender = editMessageInfo.Sender || '';
    const fromMe = targetMessageKey.fromMe === true || targetMessageKey.FromMe === true;
    const remoteJid = targetMessageKey.remoteJID || targetMessageKey.RemoteJID || '';
    const participant = targetMessageKey.participant || targetMessageKey.Participant || '';
    if (fromMe) {
        return jidToNonAD(sender);
    }
    if (server === 's.whatsapp.net' || server === 'lid') {
        return jidToNonAD(remoteJid);
    }
    return jidToNonAD(participant);
}
function generateMsgSecretKeyForMessageEdit(origMsgId, origSenderJid, modificationSenderJid, origMsgSecret) {
    const useCaseInfo = Buffer.concat([
        Buffer.from(origMsgId, 'utf8'),
        Buffer.from(jidToNonAD(origSenderJid), 'utf8'),
        Buffer.from(jidToNonAD(modificationSenderJid), 'utf8'),
        Buffer.from(ENC_SECRET_MESSAGE_EDIT, 'utf8'),
    ]);
    return Buffer.from((0, baileys_1.hkdf)(origMsgSecret, 32, { info: useCaseInfo.toString('latin1') }));
}
function decryptSecretEncryptedMessageEditProto(params) {
    const { encPayload, encIv, origMsgId, origSenderJid, modificationSenderJid, origMsgSecret, } = params;
    const secretKey = generateMsgSecretKeyForMessageEdit(origMsgId, origSenderJid, modificationSenderJid, origMsgSecret);
    const plaintext = (0, baileys_1.aesDecryptGCM)(encPayload, secretKey, encIv, Buffer.alloc(0));
    return baileys_1.proto.Message.decode(plaintext);
}
//# sourceMappingURL=secretEncryptedMessageEdit.js.map