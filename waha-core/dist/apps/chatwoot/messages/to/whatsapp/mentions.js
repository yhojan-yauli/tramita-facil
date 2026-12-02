"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseMentionsFromText = parseMentionsFromText;
const session_abc_1 = require("../../../../../core/abc/session.abc");
function parseMentionsFromText(text) {
    if (!text) {
        return {
            text: text,
            mentions: null,
        };
    }
    const mentions = [];
    let content = text;
    const allRegexTest = /(^|\s)@all\b/gi;
    if (allRegexTest.test(text)) {
        mentions.push('all');
        const allRegexReplace = /(^|\s)@all\b/gi;
        content = content.replace(allRegexReplace, '$1').trim();
    }
    const lidRegex = /(^|\s)@(\d{6,15})@lid\b/g;
    const lidMatches = text.matchAll(lidRegex);
    for (const match of lidMatches) {
        const lidNumber = match[2];
        const formattedLid = `${lidNumber}@lid`;
        if (!mentions.includes(formattedLid)) {
            mentions.push(formattedLid);
        }
    }
    if (mentions.length > 0) {
        const lidRegexReplace = /(^|\s)@(\d{6,15})@lid\b/g;
        content = content.replace(lidRegexReplace, '$1@$2').trim();
    }
    const phoneRegex = /(^|\s)@(\d{7,15})(?!@lid)\b/g;
    const phoneMatches = text.matchAll(phoneRegex);
    for (const match of phoneMatches) {
        const phoneNumber = match[2];
        const formattedJid = (0, session_abc_1.ensureSuffix)(phoneNumber);
        if (!mentions.includes(formattedJid)) {
            mentions.push(formattedJid);
        }
    }
    if (mentions.length == 0) {
        return {
            text: text,
            mentions: null,
        };
    }
    content = content.trim();
    if (content === '') {
        content = ' ';
    }
    return {
        text: content,
        mentions: mentions,
    };
}
//# sourceMappingURL=mentions.js.map