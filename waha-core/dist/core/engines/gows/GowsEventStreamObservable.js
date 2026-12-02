"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GowsEventStreamObservable = exports.GowsStreamEndedError = void 0;
const config_1 = require("../../auth/config");
const promiseTimeout_1 = require("../../../utils/promiseTimeout");
const rxjs_1 = require("rxjs");
class GowsStreamEndedError extends Error {
    constructor() {
        super('gRPC event stream ended');
        this.name = 'GowsStreamEndedError';
    }
}
exports.GowsStreamEndedError = GowsStreamEndedError;
class GowsEventStreamObservable extends rxjs_1.Observable {
    constructor(logger, factory) {
        super((subscriber) => {
            logger.debug('Creating grpc client and stream...');
            logger.setBindings({ id: (0, config_1.rand)() });
            const { client, stream } = factory();
            this._client = client;
            const closeTimeout = this.CLIENT_CLOSE_TIMEOUT;
            let closed = false;
            let terminated = false;
            let tearingDown = false;
            async function cleanup(reason) {
                if (closed) {
                    return;
                }
                closed = true;
                logger.debug({ reason: reason }, 'Cancelling gRPC stream...');
                try {
                    stream.cancel();
                }
                catch (err) {
                    logger.warn({ err: err }, 'Failed to cancel gRPC stream');
                }
                logger.debug({ reason: reason }, 'Closing gRPC client...');
                try {
                    client.close();
                }
                catch (err) {
                    logger.warn({ err: err }, 'Failed to close gRPC client');
                }
                await (0, promiseTimeout_1.sleep)(closeTimeout);
            }
            function terminate(err) {
                if (terminated) {
                    return;
                }
                terminated = true;
                subscriber.error(err);
            }
            stream.on('data', (raw) => {
                setImmediate(() => {
                    const obj = raw.toObject();
                    obj.data = JSON.parse(obj.data);
                    subscriber.next(obj);
                });
            });
            stream.on('end', () => {
                if (tearingDown || terminated) {
                    logger.debug('Stream ended');
                    return;
                }
                logger.error('Stream ended unexpectedly, reconnecting...');
                terminate(new GowsStreamEndedError());
            });
            stream.on('error', (err) => {
                if (tearingDown || terminated) {
                    logger.debug({ err: err }, 'Stream cancelled by client');
                    return;
                }
                logger.error(err, 'Stream error, reconnecting...');
                terminate(err);
            });
            return () => {
                tearingDown = true;
                void cleanup('teardown');
            };
        });
        this.CLIENT_CLOSE_TIMEOUT = 1000;
    }
    get client() {
        return this._client;
    }
}
exports.GowsEventStreamObservable = GowsEventStreamObservable;
//# sourceMappingURL=GowsEventStreamObservable.js.map