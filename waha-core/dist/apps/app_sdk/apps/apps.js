"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppConfigClasses = exports.AppName = void 0;
exports.GetAppConfigClass = GetAppConfigClass;
const dto_1 = require("../../argentine-phone-numbers/dto");
const dto_2 = require("../../brazilian-phone-numbers/dto");
const config_dto_1 = require("../../calls/dto/config.dto");
const config_dto_2 = require("../../chatwoot/dto/config.dto");
const config_dto_3 = require("../../mcp/dto/config.dto");
const dto_3 = require("../../mexican-phone-numbers/dto");
const config_dto_4 = require("../../phone-numbers/dto/config.dto");
var AppName;
(function (AppName) {
    AppName["argentinePhoneNumbers"] = "argentine-phone-numbers";
    AppName["brazilianPhoneNumbers"] = "brazilian-phone-numbers";
    AppName["chatwoot"] = "chatwoot";
    AppName["calls"] = "calls";
    AppName["mcp"] = "mcp";
    AppName["mexicanPhoneNumbers"] = "mexican-phone-numbers";
    AppName["phoneNumbers"] = "phone-numbers";
})(AppName || (exports.AppName = AppName = {}));
exports.AppConfigClasses = {
    [AppName.argentinePhoneNumbers]: dto_1.ArgentinePhoneNumbersAppConfig,
    [AppName.brazilianPhoneNumbers]: dto_2.BrazilianPhoneNumbersAppConfig,
    [AppName.phoneNumbers]: config_dto_4.PhoneNumbersAppConfig,
    [AppName.calls]: config_dto_1.CallsAppConfig,
    [AppName.chatwoot]: config_dto_2.ChatWootAppConfig,
    [AppName.mcp]: config_dto_3.McpAppConfig,
    [AppName.mexicanPhoneNumbers]: dto_3.MexicanPhoneNumbersAppConfig,
};
function GetAppConfigClass(name) {
    var _a;
    return (_a = exports.AppConfigClasses[name]) !== null && _a !== void 0 ? _a : Object;
}
//# sourceMappingURL=apps.js.map