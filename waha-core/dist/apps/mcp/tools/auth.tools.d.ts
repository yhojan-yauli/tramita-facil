import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { AuthPasskeyChallengeInput, AuthPasskeyConfirmationInput, AuthPasskeyConfirmInput, AuthPasskeySubmitInput, AuthQRInput, AuthRequestCodeInput, ScreenshotInput } from '@waha/apps/mcp/tools/auth.zod';
export declare class AuthTools extends McpController {
    constructor(api: WAHASelf);
    authQR({ session }: z.infer<typeof AuthQRInput>): Promise<{
        content: {
            type: "image";
            data: string;
            mimeType: string;
        }[];
    }>;
    screenshot({ session }: z.infer<typeof ScreenshotInput>): Promise<{
        content: {
            type: "image";
            data: string;
            mimeType: string;
        }[];
    }>;
    requestCode({ session, ...body }: z.infer<typeof AuthRequestCodeInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    passkeyChallenge({ session, }: z.infer<typeof AuthPasskeyChallengeInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    passkeySubmit({ session, ...body }: z.infer<typeof AuthPasskeySubmitInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    passkeyConfirmation({ session, }: z.infer<typeof AuthPasskeyConfirmationInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    passkeyConfirm({ session }: z.infer<typeof AuthPasskeyConfirmInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
