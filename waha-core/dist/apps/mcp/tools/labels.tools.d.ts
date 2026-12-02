import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { LabelBodyInput, LabelChatInput, LabelIdInput, LabelsSessionInput, LabelUpdateInput, SetChatLabelsInput } from '@waha/apps/mcp/tools/labels.zod';
export declare class LabelTools extends McpController {
    constructor(api: WAHASelf);
    getAll({ session }: z.infer<typeof LabelsSessionInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    create({ session, ...body }: z.infer<typeof LabelBodyInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    update({ session, labelId, ...body }: z.infer<typeof LabelUpdateInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    delete({ session, labelId }: z.infer<typeof LabelIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getChatLabels({ session, chatId }: z.infer<typeof LabelChatInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    setChatLabels({ session, chatId, ...body }: z.infer<typeof SetChatLabelsInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getChatsByLabel({ session, labelId }: z.infer<typeof LabelIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
