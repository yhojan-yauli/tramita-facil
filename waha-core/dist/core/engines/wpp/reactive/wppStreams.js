"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._assertWppStreams = void 0;
exports.buildWppStreams = buildWppStreams;
const rxjs_1 = require("rxjs");
const fromWppCallback_1 = require("./fromWppCallback");
exports._assertWppStreams = true;
void exports._assertWppStreams;
function buildWppStreams(wpp) {
    return {
        onMessage: (0, fromWppCallback_1.fromWppCallback)('onMessage', (cb) => wpp.onMessage(cb)).pipe((0, rxjs_1.share)()),
        onAnyMessage: (0, fromWppCallback_1.fromWppCallback)('onAnyMessage', (cb) => wpp.onAnyMessage(cb)).pipe((0, rxjs_1.share)()),
        onAck: (0, fromWppCallback_1.fromWppCallback)('onAck', (cb) => wpp.onAck(cb)).pipe((0, rxjs_1.share)()),
        onMessageEdit: (0, fromWppCallback_1.fromWppCallback)('onMessageEdit', (cb) => wpp.onMessageEdit(cb)).pipe((0, rxjs_1.share)()),
        onNotificationMessage: (0, fromWppCallback_1.fromWppCallback)('onNotificationMessage', (cb) => wpp.onNotificationMessage(cb)).pipe((0, rxjs_1.share)()),
        onParticipantsChanged: (0, fromWppCallback_1.fromWppCallback)('onParticipantsChanged', (cb) => wpp.onParticipantsChanged(cb)).pipe((0, rxjs_1.share)()),
        onStateChange: (0, fromWppCallback_1.fromWppCallback)('onStateChange', (cb) => wpp.onStateChange(cb)).pipe((0, rxjs_1.share)()),
        onStreamChange: (0, fromWppCallback_1.fromWppCallback)('onStreamChange', (cb) => wpp.onStreamChange(cb)).pipe((0, rxjs_1.share)()),
        onIncomingCall: (0, fromWppCallback_1.fromWppCallback)('onIncomingCall', (cb) => wpp.onIncomingCall(cb)).pipe((0, rxjs_1.share)()),
        onInterfaceChange: (0, fromWppCallback_1.fromWppCallback)('onInterfaceChange', (cb) => wpp.onInterfaceChange(cb)).pipe((0, rxjs_1.share)()),
        onPresenceChanged: (0, fromWppCallback_1.fromWppCallback)('onPresenceChanged', (cb) => wpp.onPresenceChanged(cb)).pipe((0, rxjs_1.share)()),
        onLiveLocation: (0, fromWppCallback_1.fromWppCallback)('onLiveLocation', (cb) => wpp.onLiveLocation(cb)).pipe((0, rxjs_1.share)()),
        onAddedToGroup: (0, fromWppCallback_1.fromWppCallback)('onAddedToGroup', (cb) => wpp.onAddedToGroup(cb)).pipe((0, rxjs_1.share)()),
        onRevokedMessage: (0, fromWppCallback_1.fromWppCallback)('onRevokedMessage', (cb) => wpp.onRevokedMessage(cb)).pipe((0, rxjs_1.share)()),
        onReactionMessage: (0, fromWppCallback_1.fromWppCallback)('onReactionMessage', (cb) => wpp.onReactionMessage(cb)).pipe((0, rxjs_1.share)()),
        onPollResponse: (0, fromWppCallback_1.fromWppCallback)('onPollResponse', (cb) => wpp.onPollResponse(cb)).pipe((0, rxjs_1.share)()),
        onUpdateLabel: (0, fromWppCallback_1.fromWppCallback)('onUpdateLabel', (cb) => wpp.onUpdateLabel(cb)).pipe((0, rxjs_1.share)()),
        onOrderStatusUpdate: (0, fromWppCallback_1.fromWppCallback)('onOrderStatusUpdate', (cb) => wpp.onOrderStatusUpdate(cb)).pipe((0, rxjs_1.share)()),
    };
}
//# sourceMappingURL=wppStreams.js.map