"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WidJIDPluginsProvider = void 0;
exports.isJidEngine = isJidEngine;
const common_1 = require("@nestjs/common");
const config_1 = require("../../config");
const WidToJIDPlugin_1 = require("./WidToJIDPlugin");
const enums_dto_1 = require("../../structures/enums.dto");
const JID_ENGINES = [enums_dto_1.WAHAEngine.NOWEB, enums_dto_1.WAHAEngine.GOWS];
function isJidEngine(env) {
    return JID_ENGINES.includes((0, config_1.getEngineName)());
}
let WidJIDPluginsProvider = class WidJIDPluginsProvider {
    plugins(session) {
        return [WidToJIDPlugin_1.WidToJIDPlugin.with(null, null)];
    }
};
exports.WidJIDPluginsProvider = WidJIDPluginsProvider;
exports.WidJIDPluginsProvider = WidJIDPluginsProvider = __decorate([
    (0, common_1.Injectable)()
], WidJIDPluginsProvider);
//# sourceMappingURL=wid-jid.plugins.js.map