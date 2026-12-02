"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlJsonQuery = void 0;
class PsqlJsonQuery {
    filter(field, key, value) {
        const paths = key.split('.');
        key = paths.pop();
        const jsonPath = paths.map((k) => `'${k}'`).join('->');
        if (jsonPath) {
            return [`${field}::json->${jsonPath}->>'${key}' = ? `, value];
        }
        return [`${field}::json->>'${key}' = ? `, value];
    }
    sortBy(field, sortBy, direction) {
        const paths = sortBy.split('.');
        sortBy = paths.pop();
        const jsonPath = paths.map((k) => `'${k}'`).join('->');
        if (jsonPath) {
            return `${field}::json->${jsonPath}->>'${sortBy}' ${direction}`;
        }
        return `${field}::json->>'${sortBy}' ${direction}`;
    }
}
exports.PsqlJsonQuery = PsqlJsonQuery;
//# sourceMappingURL=PsqlJsonQuery.js.map