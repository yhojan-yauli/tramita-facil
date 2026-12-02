"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthTools = void 0;
const zod_1 = require("zod");
const controller_1 = require("../decorators/controller");
const tool_1 = require("../decorators/tool");
const auth_zod_1 = require("./auth.zod");
function AuthContent(key) {
    const open = key
        ? `add "?x-api-key=${key}" to the query params (this is a control-only key scoped to this session)`
        : `append "?x-api-key=YOUR_API_KEY" to the query params, using the key you already have`;
    return {
        type: 'text',
        text: `
You can either ask the user to scan a QR code or provide a phone number and call auth-request-code. auth-request-code is preferable, so ask for the phone number and pass it in international format without +.
If the user wants to open the QR code or screenshot in a browser, ${open}.
`,
    };
}
class AuthTools extends controller_1.McpController {
    constructor(api) {
        super(api);
    }
    async authQR({ session }) {
        const result = await this.imageRequest(`/api/${session}/auth/qr`);
        const key = await this.controlApiKey(session);
        result.content.push(AuthContent(key));
        return result;
    }
    async screenshot({ session }) {
        const result = await this.imageRequest(`/api/screenshot?session=${session}`);
        const key = await this.controlApiKey(session);
        result.content.push(AuthContent(key));
        return result;
    }
    async requestCode(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        const result = await this.textRequest({
            method: 'POST',
            url: `/api/${session}/auth/request-code`,
            data: body,
        });
        result.content.push({
            type: 'text',
            text: 'Share the pairing code with the user and ask them to complete linking:\n' +
                '1. Open WhatsApp on your phone\n' +
                '2. Tap More Options ⋮ or Settings\n' +
                '3. Tap Linked Devices → Link a device\n' +
                '4. Tap "Link with phone number instead" and enter the code',
        });
        return result;
    }
    async passkeyChallenge({ session, }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/auth/passkey/challenge`,
        });
    }
    async passkeySubmit(_a) {
        var { session } = _a, body = __rest(_a, ["session"]);
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/auth/passkey`,
            data: body,
        });
    }
    async passkeyConfirmation({ session, }) {
        return this.textRequest({
            method: 'GET',
            url: `/api/${session}/auth/passkey/confirmation`,
        });
    }
    async passkeyConfirm({ session }) {
        return this.textRequest({
            method: 'POST',
            url: `/api/${session}/auth/passkey/confirm`,
        });
    }
}
exports.AuthTools = AuthTools;
__decorate([
    (0, tool_1.Tool)('auth-qr', {
        title: 'Get QR code',
        description: 'Get QR code to pair WhatsApp Session. ' +
            'The first QR code is valid for 60 seconds; each subsequent code is valid for 20 seconds. ' +
            'If the code expires before scanning, call this tool again to get a fresh one. ' +
            'If you run out of codes the server closes the connection — reconnect and start over.',
        inputSchema: auth_zod_1.AuthQRInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthTools.prototype, "authQR", null);
__decorate([
    (0, tool_1.Tool)('screenshot', {
        title: 'Get screenshot',
        description: 'Get a screenshot of the current WhatsApp Web page (WEBJS/WPP only)',
        inputSchema: auth_zod_1.ScreenshotInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthTools.prototype, "screenshot", null);
__decorate([
    (0, tool_1.Tool)('auth-request-code', {
        title: 'Request pairing code',
        description: 'Request a one-time pairing code for phone-number-based authentication (alternative to QR). ' +
            'Leave method empty for Web pairing.',
        inputSchema: auth_zod_1.AuthRequestCodeInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthTools.prototype, "requestCode", null);
__decorate([
    (0, tool_1.Tool)('auth-passkey-challenge', {
        title: 'Get passkey challenge',
        description: 'Get the pending passkey (WebAuthn) challenge for a session in PASSKEY_REQUIRED status. ' +
            'Fails with 422 when nothing is pending. ' +
            'You cannot sign the challenge yourself - the assertion has to be produced by an authenticator ' +
            'on the https://web.whatsapp.com origin (the WAHA browser extension, or the DevTools fallback). ' +
            'Hand the challenge to the user, then submit the result with auth-passkey-submit.',
        inputSchema: auth_zod_1.AuthPasskeyChallengeInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthTools.prototype, "passkeyChallenge", null);
__decorate([
    (0, tool_1.Tool)('auth-passkey-submit', {
        title: 'Submit passkey assertion',
        description: 'Submit the WebAuthn assertion produced by navigator.credentials.get() to finish passkey pairing. ' +
            'Get the challenge from auth-passkey-challenge first. ' +
            'After this the session usually goes straight to WORKING; ' +
            'if it goes to PASSKEY_CONFIRMATION_REQUIRED instead, follow up with auth-passkey-confirmation.',
        inputSchema: auth_zod_1.AuthPasskeySubmitInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthTools.prototype, "passkeySubmit", null);
__decorate([
    (0, tool_1.Tool)('auth-passkey-confirmation', {
        title: 'Get passkey confirmation code',
        description: 'Get the pending passkey confirmation code for a session in PASSKEY_CONFIRMATION_REQUIRED status. ' +
            'Fails with 422 when nothing is pending. ' +
            'Show the code to the user, ask them to check it matches the one on their phone, ' +
            'then call auth-passkey-confirm.',
        inputSchema: auth_zod_1.AuthPasskeyConfirmationInput,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthTools.prototype, "passkeyConfirmation", null);
__decorate([
    (0, tool_1.Tool)('auth-passkey-confirm', {
        title: 'Confirm passkey pairing',
        description: 'Finish passkey pairing after the user confirmed the code matches the one shown on their phone. ' +
            'Only call it once the user has verified the code from auth-passkey-confirmation.',
        inputSchema: auth_zod_1.AuthPasskeyConfirmInput,
        annotations: {
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthTools.prototype, "passkeyConfirm", null);
//# sourceMappingURL=auth.tools.js.map