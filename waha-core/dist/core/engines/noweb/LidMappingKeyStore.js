"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LidMappingKeyStore = void 0;
const rxjs_1 = require("rxjs");
const LID_MAPPING = 'lid-mapping';
const REVERSE_SUFFIX = '_reverse';
const DIGITS = /^\d+$/;
class LidMappingKeyStore {
    constructor(keys) {
        this.keys = keys;
        this.lids$ = new rxjs_1.Subject();
    }
    get(type, ids) {
        return this.keys.get(type, ids);
    }
    async set(data) {
        await this.keys.set(data);
        const mappings = data[LID_MAPPING];
        if (!mappings) {
            return;
        }
        const lids = [];
        for (const [pnUser, value] of Object.entries(mappings)) {
            if (value == null || pnUser.endsWith(REVERSE_SUFFIX)) {
                continue;
            }
            const lidUser = value;
            if (!DIGITS.test(pnUser) || !DIGITS.test(lidUser)) {
                continue;
            }
            lids.push({ lid: `${lidUser}@lid`, pn: `${pnUser}@s.whatsapp.net` });
        }
        if (lids.length > 0) {
            this.lids$.next(lids);
        }
    }
    clear() {
        var _a, _b;
        return (_b = (_a = this.keys).clear) === null || _b === void 0 ? void 0 : _b.call(_a);
    }
}
exports.LidMappingKeyStore = LidMappingKeyStore;
//# sourceMappingURL=LidMappingKeyStore.js.map