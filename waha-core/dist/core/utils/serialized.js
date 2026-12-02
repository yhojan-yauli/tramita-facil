"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetSerializedWid = GetSerializedWid;
exports.GetSerializedMsgKey = GetSerializedMsgKey;
exports.GetSerialized = GetSerialized;
function cached(id) {
    if (id == null) {
        return { done: true, value: id };
    }
    if (typeof id === 'string') {
        return { done: true, value: id };
    }
    if (typeof id._serialized === 'string' && id._serialized !== '') {
        return { done: true, value: id._serialized };
    }
    return { done: false, value: null };
}
function GetSerializedWid(id) {
    const hit = cached(id);
    if (hit.done) {
        return hit.value;
    }
    let value;
    if (id.user != null && id.server != null) {
        value =
            id.user === 'call'
                ? 'call'
                : `${id.user}${id.device ? `:${id.device}` : ''}@${id.server}`;
    }
    else {
        value = null;
    }
    if (value != null) {
        id._serialized = value;
    }
    return value;
}
function GetSerializedMsgKey(id) {
    const hit = cached(id);
    if (hit.done) {
        return hit.value;
    }
    let value;
    if (id.remote != null && id.id != null) {
        const remote = GetSerializedWid(id.remote);
        const participant = id.participant != null ? GetSerializedWid(id.participant) : null;
        value =
            `${id.fromMe ? 'true' : 'false'}_${remote}_${id.id}` +
                (id.self ? `_${id.self}` : '') +
                (participant ? `_${participant}` : '');
    }
    else {
        value = null;
    }
    if (value != null) {
        id._serialized = value;
    }
    return value;
}
function GetSerialized(id) {
    const hit = cached(id);
    if (hit.done) {
        return hit.value;
    }
    if (id.remote != null && id.id != null) {
        return GetSerializedMsgKey(id);
    }
    if (id.user != null && id.server != null) {
        return GetSerializedWid(id);
    }
    return null;
}
//# sourceMappingURL=serialized.js.map