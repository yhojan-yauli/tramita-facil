"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const grpc = require("@grpc/grpc-js");
const GowsEventStreamObservable_1 = require("./GowsEventStreamObservable");
const events_1 = require("events");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
class FakeStream extends events_1.EventEmitter {
    constructor() {
        super(...arguments);
        this.cancelled = false;
    }
    cancel() {
        this.cancelled = true;
    }
    failWithStatus(err) {
        process.nextTick(() => this.emit('end'));
        this.emit('error', err);
    }
    endCleanly() {
        process.nextTick(() => this.emit('end'));
    }
}
class FakeClient {
    constructor() {
        this.closed = false;
    }
    close() {
        this.closed = true;
    }
}
function buildLogger() {
    function noop() {
        return undefined;
    }
    return {
        debug: noop,
        info: noop,
        warn: noop,
        error: noop,
        setBindings: noop,
    };
}
function drainTicks() {
    return new Promise((resolve) => setImmediate(resolve));
}
function observe(stream, client) {
    const observable = new GowsEventStreamObservable_1.GowsEventStreamObservable(buildLogger(), () => ({
        client: client,
        stream: stream,
    }));
    observable.CLIENT_CLOSE_TIMEOUT = 0;
    const next = jest.fn();
    const error = jest.fn();
    const complete = jest.fn();
    const subscription = observable.subscribe({
        next: next,
        error: error,
        complete: complete,
    });
    return {
        next: next,
        error: error,
        complete: complete,
        subscription: subscription,
    };
}
describe('GowsEventStreamObservable', () => {
    it('errors (not completes) when the stream fails with a non OK status', async () => {
        const stream = new FakeStream();
        const client = new FakeClient();
        const { error, complete } = observe(stream, client);
        const err = { code: grpc.status.UNAVAILABLE, message: 'unavailable' };
        stream.failWithStatus(err);
        await drainTicks();
        expect(error).toHaveBeenCalledTimes(1);
        expect(error).toHaveBeenCalledWith(err);
        expect(complete).not.toHaveBeenCalled();
        expect(stream.cancelled).toBe(true);
        expect(client.closed).toBe(true);
    });
    it('errors (not completes) when the stream ends cleanly', async () => {
        const stream = new FakeStream();
        const client = new FakeClient();
        const { error, complete } = observe(stream, client);
        stream.endCleanly();
        await drainTicks();
        expect(error).toHaveBeenCalledTimes(1);
        expect(error.mock.calls[0][0]).toBeInstanceOf(GowsEventStreamObservable_1.GowsStreamEndedError);
        expect(complete).not.toHaveBeenCalled();
    });
    it('does not error when we cancel the stream ourselves', async () => {
        const stream = new FakeStream();
        const client = new FakeClient();
        const { error, complete, subscription } = observe(stream, client);
        subscription.unsubscribe();
        stream.emit('error', { code: grpc.status.CANCELLED });
        stream.emit('end');
        await drainTicks();
        expect(error).not.toHaveBeenCalled();
        expect(complete).not.toHaveBeenCalled();
        expect(stream.cancelled).toBe(true);
        expect(client.closed).toBe(true);
    });
    it('reconnects via retry() when merged with a never ending subject', async () => {
        const streams = [new FakeStream(), new FakeStream()];
        const clients = [new FakeClient(), new FakeClient()];
        let attempt = 0;
        const observable = new GowsEventStreamObservable_1.GowsEventStreamObservable(buildLogger(), () => {
            const index = attempt;
            attempt += 1;
            return { client: clients[index], stream: streams[index] };
        });
        observable.CLIENT_CLOSE_TIMEOUT = 0;
        const local$ = new rxjs_1.Subject();
        const next = jest.fn();
        const error = jest.fn();
        const subscription = (0, rxjs_1.merge)(observable, local$)
            .pipe((0, operators_1.retry)({ delay: 1 }))
            .subscribe({ next: next, error: error });
        streams[0].failWithStatus({ code: grpc.status.INTERNAL });
        await drainTicks();
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(attempt).toBe(2);
        expect(error).not.toHaveBeenCalled();
        streams[1].emit('data', {
            toObject: () => ({ event: 'Message', data: '{"id":"1"}' }),
        });
        await drainTicks();
        expect(next).toHaveBeenCalledTimes(1);
        expect(next.mock.calls[0][0]).toEqual({
            event: 'Message',
            data: { id: '1' },
        });
        subscription.unsubscribe();
    });
});
//# sourceMappingURL=GowsEventStreamObservable.test.js.map