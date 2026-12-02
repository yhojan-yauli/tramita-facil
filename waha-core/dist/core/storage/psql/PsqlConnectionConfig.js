"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePsql = parsePsql;
exports.changeDatabasePsql = changeDatabasePsql;
exports.addSuffix = addSuffix;
exports.stringifyPsql = stringifyPsql;
function parsePsql(url) {
    const urlObj = new URL(url);
    if (urlObj.protocol != 'postgresql:' && urlObj.protocol != 'postgres:') {
        throw new Error('Invalid postgresql url');
    }
    const host = urlObj.hostname;
    const port = parseInt(urlObj.port, 10) || 5432;
    const user = urlObj.username;
    const password = urlObj.password;
    const database = urlObj.pathname.split('/')[1];
    const ssl = urlObj.searchParams.get('sslmode') !== 'disable'
        ? { rejectUnauthorized: false }
        : false;
    return {
        host,
        port,
        user,
        password,
        database,
        ssl,
    };
}
function changeDatabasePsql(config, name) {
    return Object.assign(Object.assign({}, config), { password: config.password, database: name });
}
function addSuffix(config, suffix) {
    suffix = suffix || 'Unknown';
    config.application_name = `${config.application_name}/${suffix}`;
}
function stringifyPsql(config) {
    const url = new URL(`postgresql://${config.user}:${config.password}@${config.host}:${config.port}/${config.database}`);
    if (!config.ssl) {
        url.searchParams.set('sslmode', 'disable');
    }
    return url.toString();
}
//# sourceMappingURL=PsqlConnectionConfig.js.map