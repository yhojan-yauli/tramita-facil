"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Action = exports.server = exports.session = void 0;
class session {
    constructor(name) {
        this.name = name;
    }
}
exports.session = session;
class server {
}
exports.server = server;
var Action;
(function (Action) {
    Action["Manage"] = "manage";
    Action["List"] = "list";
    Action["Retrieve"] = "retrieve";
    Action["Create"] = "create";
    Action["Delete"] = "delete";
    Action["Setting"] = "setting";
    Action["Control"] = "control";
    Action["App"] = "app";
    Action["Read"] = "read";
    Action["Send"] = "send";
})(Action || (exports.Action = Action = {}));
//# sourceMappingURL=casl.types.js.map