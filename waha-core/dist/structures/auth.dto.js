ook":true,"has_img_messenger":false},"1F3FE":{"unified":"1F918-1F3FE","non_qualified":null,"image":"1f918-1f3fe.png","sheet_x":37,"sheet_y":36,"added_in":"8.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false},"1F3FF":{"unified":"1F918-1F3FF","non_qualified":null,"image":"1f918-1f3ff.png","sheet_x":37,"sheet_y":37,"added_in":"8.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false}},"a":"Sign of the Horns","b":"1F918","d":true,"e":true,"f":true,"g":true,"h":true,"i":false,"k":[37,32],"n":["sign_of_the_horns"],"o":8},"call_me_hand":{"skin_variations":{"1F3FB":{"unified":"1F919-1F3FB","non_qualified":null,"image":"1f919-1f3fb.png","sheet_x":37,"sheet_y":39,"added_in":"9.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false},"1F3FC":{"unified":"1F919-1F3FC","non_qualified":null,"image":"1f919-1f3fc.png","sheet_x":37,"sheet_y":40,"added_in":"9.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false},"1F3FD":{"unified":"1F919-1F3FD","non_qualified":null,"image":"1f919-1f3fd.png","sheet_x":37,"sheet_y":41,"added_in":"9.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false},"1F3FE":{"unified":"1F919-1F3FE","non_qualified":null,"image":"1f919-1f3fe.png","sheet_x":37,"sheet_y":42,"added_in":"9.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false},"1F3FF":{"unified":"1F919-1F3FF","non_qualified":null,"image":"1f919-1f3ff.png","sheet_x":37,"sheet_y":43,"added_in":"9.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false}},"a":"Call Me Hand","b":"1F919","d":true,"e":true,"f":true,"g":true,"h":true,"i":false,"j":["hands","gesture"],"k":[37,38],"o":9},"raised_hand_with_fingers_splayed":{"skin_variations":{"1F3FB":{"unified":"1F590-1F3FB","non_qualified":null,"image":"1f590-1f3fb.png","sheet_x":29,"sheet_y":33,"added_in":"8.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false},"1F3FC":{"unified":"1F590-1F3FC","non_qualified":null,"image":"1f590-1f3fc.png","sheet_x":29,"sheet_y":34,"added_in":"8.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false},"1F3FD":{"unified":"1F590-1F3FD","non_qualified":null,"image":"1f590-1f3fd.png","sheet_x":29,"sheet_y":35,"added_in":"8.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false},"1F3FE":{"unified":"1F590-1F3FE","non_qualified":null,"image":"1f590-1f3fe.png","sheet_x":29,"sheet_y":36,"added_in":"8.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false},"1F3FF":{"unified":"1F590-1F3FF","non_qualified":null,"image":"1f590-1f3ff.png","sheet_x":29,"sheet_y":37,"added_in":"8.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":false}},"a":"Raised Hand with Fingers Splayed","b":"1F590-FE0F","c":"1F590","d":true,"e":true,"f":true,"g":true,"h":true,"i":false,"j":["hand","fingers","palm"],"k":[29,32],"o":7},"hand":{"skin_variations":{"1F3FB":{"unified":"270B-1F3FB","non_qualified":null,"image":"270b-1f3fb.png","sheet_x":49,"sheet_y":25,"added_in":"8.0","has_img_apple":true,"has_img_google":true,"has_img_twitter":true,"has_img_emojione":true,"has_img_facebook":true,"has_img_messenger":true},"1F3FC":{"unified":"270B-1F3FC","non_qualified":null,"image":"270b-1f3fc.)({
        description: 'Base64url-encoded signature from the authenticator.',
    }),
    __metadata("design:type", String)
], PasskeyAssertionResponseData.prototype, "signature", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded user handle, if returned by the authenticator.',
        required: false,
    }),
    __metadata("design:type", String)
], PasskeyAssertionResponseData.prototype, "userHandle", void 0);
class PasskeyAssertionRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, rawId: { required: true, type: () => String }, type: { required: true, type: () => String }, response: { required: true, type: () => require("./auth.dto").PasskeyAssertionResponseData } };
    }
}
exports.PasskeyAssertionRequest = PasskeyAssertionRequest;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Credential ID, as returned by navigator.credentials.get().toJSON().',
    }),
    __metadata("design:type", String)
], PasskeyAssertionRequest.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded raw credential ID.',
    }),
    __metadata("design:type", String)
], PasskeyAssertionRequest.prototype, "rawId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Always "public-key".',
        example: 'public-key',
    }),
    __metadata("design:type", String)
], PasskeyAssertionRequest.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: PasskeyAssertionResponseData }),
    __metadata("design:type", PasskeyAssertionResponseData)
], PasskeyAssertionRequest.prototype, "response", void 0);
class PasskeyAllowedCredential {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, type: { required: true, type: () => String }, transports: { required: false, type: () => [String] } };
    }
}
exports.PasskeyAllowedCredential = PasskeyAllowedCredential;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded credential ID.',
    }),
    __metadata("design:type", String)
], PasskeyAllowedCredential.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Always "public-key".',
        example: 'public-key',
    }),
    __metadata("design:type", String)
], PasskeyAllowedCredential.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Authenticator transports the credential supports.',
        example: ['internal', 'hybrid'],
        required: false,
    }),
    __metadata("design:type", Array)
], PasskeyAllowedCredential.prototype, "transports", void 0);
class PasskeyChallenge {
    static _OPENAPI_METADATA_FACTORY() {
        return { challenge: { required: true, type: () => String }, timeout: { required: true, type: () => Number }, rpId: { required: true, type: () => String }, allowCredentials: { required: true, type: () => [require("./auth.dto").PasskeyAllowedCredential] }, userVerification: { required: true, type: () => String }, extensions: { required: false, type: () => Object } };
    }
}
exports.PasskeyChallenge = PasskeyChallenge;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded challenge to sign.',
    }),
    __metadata("design:type", String)
], PasskeyChallenge.prototype, "challenge", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'How long the challenge is valid for, in milliseconds.',
        example: 60000,
    }),
    __metadata("design:type", Number)
], PasskeyChallenge.prototype, "timeout", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Relying party ID.',
        example: 'web.whatsapp.com',
    }),
    __metadata("design:type", String)
], PasskeyChallenge.prototype, "rpId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [PasskeyAllowedCredential] }),
    __metadata("design:type", Array)
], PasskeyChallenge.prototype, "allowCredentials", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'required',
    }),
    __metadata("design:type", String)
], PasskeyChallenge.prototype, "userVerification", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'WebAuthn extensions requested by WhatsApp.',
        required: false,
    }),
    __metadata("design:type", Object)
], PasskeyChallenge.prototype, "extensions", void 0);
class PasskeyConfirmationResponse {
    static _OPENAPI_METADATA_FACTORY() {
        return { code: { required: true, type: () => String } };
    }
}
exports.PasskeyConfirmationResponse = PasskeyConfirmationResponse;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The code the user must verify against the one shown on their phone.',
        example: '1234',
    }),
    __metadata("design:type", String)
], PasskeyConfirmationResponse.prototype, "code", void 0);
//# sourceMappingURL=auth.dto.js.map