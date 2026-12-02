"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GowsSubprocess = void 0;
const promiseTimeout_1 = require("../../../utils/promiseTimeout");
const child_process_1 = require("child_process");
class GowsSubprocess {
    constructor(logger, path, socket, pprof = false) {
        this.logger = logger;
        this.path = path;
        this.socket = socket;
        this.pprof = pprof;
        this.checkIntervalMs = 100;
        this.readyDelayMs = 1000;
        this.stopTimeoutMs = 3000;
        this.readyText = 'gRPC server started!';
        this.ready = false;
        this.stdoutBuffer = '';
    }
    start(onExit) {
        var _a, _b, _c, _d;
        this.logger.info('Starting GOWS subprocess...');
        this.logger.debug(`GOWS path '${this.path}', socket: '${this.socket}'...`);
        const args = ['--socket', this.socket];
        if (this.pprof) {
            this.logger.info('Debug mode enabled, adding pprof flags');
            args.push('--pprof');
            args.push('--pprof-port=6060');
            args.push('--pprof-host=0.0.0.0');
        }
        this.child = (0, child_process_1.spawn)(this.path, args, {
            detached: true,
        });
        this.logger.debug(`GOWS started with PID: ${this.child.pid}`);
        this.child.on('close', (code, signal) => {
            const msg = code !== null
                ? `GOWS subprocess closed with code ${code}`
                : `GOWS subprocess closed by signal ${signal}`;
            this.logger.debug(msg);
            onExit(code, signal);
        });
        this.child.on('error', (err) => {
            this.logger.error(`GOWS subprocess error: ${err}`);
        });
        (_a = this.child.stderr) === null || _a === void 0 ? void 0 : _a.setEncoding('utf8');
        (_b = this.child.stderr) === null || _b === void 0 ? void 0 : _b.on('data', (data) => {
            this.logger.error(data.toString().trim());
        });
        (_c = this.child.stdout) === null || _c === void 0 ? void 0 : _c.setEncoding('utf8');
        (_d = this.child.stdout) === null || _d === void 0 ? void 0 : _d.on('data', (data) => {
            this.handleStdout(data.toString());
        });
    }
    handleStdout(chunk) {
        var _a;
        this.stdoutBuffer += chunk;
        const parts = this.stdoutBuffer.split('\n');
        this.stdoutBuffer = (_a = parts.pop()) !== null && _a !== void 0 ? _a : '';
        parts.forEach((line) => {
            const trimmed = line.trim();
            if (!trimmed) {
                return;
            }
            this.log(trimmed);
            void this.checkReady(trimmed);
        });
        void this.checkReady(this.stdoutBuffer);
    }
    async checkReady(text) {
        if (this.ready || !text.includes(this.readyText)) {
            return;
        }
        await (0, promiseTimeout_1.sleep)(this.readyDelayMs);
        this.ready = true;
        this.logger.info('GOWS is ready');
    }
    async waitWhenReady(timeout) {
        const started = await (0, promiseTimeout_1.waitUntil)(async () => this.ready, this.checkIntervalMs, timeout);
        if (!started) {
            const msg = `GOWS did not start after ${timeout} ms`;
            this.logger.error(msg);
            throw new Error(msg);
        }
    }
    async stop() {
        this.logger.info('Stopping GOWS subprocess...');
        const child = this.child;
        if (!child || child.exitCode !== null || child.signalCode !== null) {
            return;
        }
        const exited = new Promise((resolve) => child.once('exit', resolve));
        child.kill('SIGTERM');
        await (0, promiseTimeout_1.promiseTimeout)(this.stopTimeoutMs, exited).catch(() => {
            this.logger.warn(`GOWS did not exit in ${this.stopTimeoutMs}ms, sending SIGKILL`);
            child.kill('SIGKILL');
        });
        this.logger.info('GOWS subprocess stopped');
    }
    log(msg) {
        if (msg.startsWith('ERROR | ')) {
            this.logger.error(msg.slice(8));
        }
        else if (msg.startsWith('WARN | ')) {
            this.logger.warn(msg.slice(7));
        }
        else if (msg.startsWith('INFO | ')) {
            this.logger.info(msg.slice(7));
        }
        else if (msg.startsWith('DEBUG | ')) {
            this.logger.debug(msg.slice(8));
        }
        else if (msg.startsWith('TRACE | ')) {
            this.logger.trace(msg.slice(8));
        }
        else {
            this.logger.info(msg);
        }
    }
}
exports.GowsSubprocess = GowsSubprocess;
//# sourceMappingURL=GowsSubprocess.js.map