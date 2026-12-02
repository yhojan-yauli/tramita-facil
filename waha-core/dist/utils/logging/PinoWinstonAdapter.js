"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PinoWinstonAdapter = void 0;
const lodash_1 = require("lodash");
class PinoWinstonAdapter {
    constructor(logger) {
        this.logger = logger;
    }
    log(levelOrEntry, message, meta) {
        if ((0, lodash_1.isPlainObject)(levelOrEntry)) {
            const _a = levelOrEntry, { level, message: entryMessage } = _a, entryMeta = __rest(_a, ["level", "message"]);
            this.write(level, entryMessage, entryMeta);
            return this;
        }
        this.write(levelOrEntry, message, meta);
        return this;
    }
    error(message, ...meta) {
        this.write('error', message, meta[0]);
        return this;
    }
    warn(message, ...meta) {
        this.write('warn', message, meta[0]);
        return this;
    }
    info(message, ...meta) {
        this.write('info', message, meta[0]);
        return this;
    }
    http(message, ...meta) {
        this.write('http', message, meta[0]);
        return this;
    }
    verbose(message, ...meta) {
        this.write('verbose', message, meta[0]);
        return this;
    }
    debug(message, ...meta) {
        this.write('debug', message, meta[0]);
        return this;
    }
    silly(message, ...meta) {
        this.write('silly', message, meta[0]);
        return this;
    }
    write(level, message, meta) {
        const payload = this.normalizeMeta(meta);
        const method = this.getPinoMethod(level);
        if (message instanceof Error) {
            this.logWithMethod(method, payload, message.message, message);
            return;
        }
        if (typeof message === 'string') {
            this.logWithMethod(method, payload, message);
            return;
        }
        if (message !== undefined) {
            payload.message = message;
        }
        this.logWithMethod(method, payload, '');
    }
    getPinoMethod(level) {
        switch (level) {
            case 'error':
                return 'error';
            case 'warn':
                return 'warn';
            case 'debug':
            case 'verbose':
                return 'debug';
            case 'silly':
                return 'trace';
            case 'http':
            case 'info':
            default:
                return 'info';
        }
    }
    normalizeMeta(meta) {
        if ((0, lodash_1.isPlainObject)(meta)) {
            return Object.assign({}, meta);
        }
        if (meta instanceof Error) {
            return { err: meta };
        }
        if (meta !== undefined && meta !== null) {
            return { meta };
        }
        return {};
    }
    logWithMethod(method, payload, message, error) {
        switch (method) {
            case 'error':
                if (error) {
                    this.logger.error(Object.assign(Object.assign({}, payload), { err: error }), message);
                }
                else {
                    this.logger.error(payload, message);
                }
                return;
            case 'warn':
                this.logger.warn(payload, message);
                return;
            case 'debug':
                this.logger.debug(payload, message);
                return;
            case 'trace':
                this.logger.trace(payload, message);
                return;
            case 'info':
            default:
                this.logger.info(payload, message);
                return;
        }
    }
}
exports.PinoWinstonAdapter = PinoWinstonAdapter;
//# sourceMappingURL=PinoWinstonAdapter.js.map