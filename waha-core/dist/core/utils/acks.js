"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusToAck = StatusToAck;
exports.AckToStatus = AckToStatus;
exports.StatusStringToStatus = StatusStringToStatus;
const enums_dto_1 = require("../../structures/enums.dto");
function StatusToAck(status) {
    return status - 1;
}
function AckToStatus(ack) {
    return ack + 1;
}
function StatusStringToStatus(status) {
    switch (status) {
        case enums_dto_1.WAMessageAckName.ERROR:
            return AckToStatus(enums_dto_1.WAMessageAck.ERROR);
        case enums_dto_1.WAMessageAckName.PENDING:
            return AckToStatus(enums_dto_1.WAMessageAck.PENDING);
        case enums_dto_1.WAMessageAckName.SERVER:
            return AckToStatus(enums_dto_1.WAMessageAck.SERVER);
        case enums_dto_1.WAMessageAckName.READ:
            return AckToStatus(enums_dto_1.WAMessageAck.READ);
        case enums_dto_1.WAMessageAckName.PLAYED:
            return AckToStatus(enums_dto_1.WAMessageAck.PLAYED);
        default:
            return status;
    }
}
//# sourceMappingURL=acks.js.map