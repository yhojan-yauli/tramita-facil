"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuildMessageServiceClient = BuildMessageServiceClient;
exports.BuildEventStreamClient = BuildEventStreamClient;
const gows_1 = require("./grpc/gows");
function BuildMessageServiceClient(address, credentials) {
    return new gows_1.messages.MessageServiceClient(address, credentials, {
        'grpc.max_send_message_length': 128 * 1024 * 1024,
        'grpc.max_receive_message_length': 128 * 1024 * 1024,
    });
}
function BuildEventStreamClient(address, credentials) {
    return new gows_1.messages.EventStreamClient(address, credentials, {
        'grpc.max_send_message_length': 128 * 1024 * 1024,
        'grpc.max_receive_message_length': 128 * 1024 * 1024,
        'grpc.keepalive_time_ms': 30000,
        'grpc.keepalive_timeout_ms': 10000,
        'grpc.keepalive_permit_without_calls': 1,
    });
}
//# sourceMappingURL=clients.js.map