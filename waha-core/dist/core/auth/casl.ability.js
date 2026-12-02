"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CaslAbilityFactory = void 0;
exports.FilterSessions = FilterSessions;
const common_1 = require("@nestjs/common");
const ability_1 = require("@casl/ability");
const casl_rules_1 = require("./casl.rules");
const casl_types_1 = require("./casl.types");
let CaslAbilityFactory = class CaslAbilityFactory {
    createForUser(user) {
        var _a;
        if (!user) {
            return (0, ability_1.createMongoAbility)((0, casl_rules_1.AdminRules)());
        }
        if (user.isAdmin) {
            return (0, ability_1.createMongoAbility)((0, casl_rules_1.AdminRules)());
        }
        if (user.session) {
            return (0, ability_1.createMongoAbility)((0, casl_rules_1.SessionRules)(user.session, (_a = user.actions) !== null && _a !== void 0 ? _a : null));
        }
        return (0, ability_1.createMongoAbility)([]);
    }
};
exports.CaslAbilityFactory = CaslAbilityFactory;
exports.CaslAbilityFactory = CaslAbilityFactory = __decorate([
    (0, common_1.Injectable)()
], CaslAbilityFactory);
function FilterSessions(ability, action, sessions) {
    return sessions.filter((s) => ability.can(action, new casl_types_1.session(s.name)));
}
//# sourceMappingURL=casl.ability.js.map