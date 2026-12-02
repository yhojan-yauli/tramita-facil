"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.safeLoadJson = safeLoadJson;
exports.makeSureJsonFile = makeSureJsonFile;
const fs = require("fs/promises");
const writeFileAtomic = require('write-file-atomic');
function safeLoadJson(data) {
    try {
        return JSON.parse(data);
    }
    catch (error) {
        return fixJson(data);
    }
}
function fixJson(data) {
    const value = [];
    const stack = [];
    let ind = 0;
    let current = data[0];
    if (current != '{') {
        return null;
    }
    stack.push(current);
    value.push(current);
    while (stack.length > 0 && ind < data.length) {
        ind++;
        current = data[ind];
        if (current == '{') {
            stack.push(current);
        }
        else if (current == '}') {
            stack.pop();
        }
        value.push(current);
    }
    return JSON.parse(value.join(''));
}
async function makeSureJsonFile(filepath) {
    let content;
    try {
        content = await fs.readFile(filepath, { encoding: 'utf-8' });
    }
    catch (error) {
        return;
    }
    try {
        JSON.parse(content);
        return;
    }
    catch (error) {
        console.error(`Invalid '${filepath}' JSON file, fixing it...`);
        console.error(`Previous '${filepath}' content: ${content}`);
        const data = fixJson(content);
        if (!data) {
            throw new Error(`Failed to fix '${filepath}' file. Content: ${content}`);
        }
        const fixedContent = JSON.stringify(data);
        await writeFileAtomic(filepath, fixedContent, { encoding: 'utf-8' });
        console.error(`Fixed ${filepath} file!`);
        console.error(`Fixed '${filepath}' content: ${fixedContent}`);
    }
}
//# sourceMappingURL=jsonutils.js.map