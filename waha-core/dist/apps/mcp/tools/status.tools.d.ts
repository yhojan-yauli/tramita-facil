import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { DeleteStatusInput, ImageStatusInput, StatusSessionInput, TextStatusInput, VideoStatusInput, VoiceStatusInput } from '@waha/apps/mcp/tools/status.zod';
export declare class StatusTools extends McpController {
    constructor(api: WAHASelf);
    sendText({ session, ...body }: z.infer<typeof TextStatusInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendImage({ session, ...body }: z.infer<typeof ImageStatusInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendVoice({ session, ...body }: z.infer<typeof VoiceStatusInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    sendVideo({ session, ...body }: z.infer<typeof VideoStatusInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    delete({ session, ...body }: z.infer<typeof DeleteStatusInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    newMessageId({ session }: z.infer<typeof StatusSessionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
