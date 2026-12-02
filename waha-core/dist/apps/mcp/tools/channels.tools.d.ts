import { z } from 'zod';
import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { McpController } from '@waha/apps/mcp/decorators/controller';
import { ChannelCreateInput, ChannelIdInput, ChannelPreviewMessagesInput, ChannelsListInput, ChannelSearchByTextInput, ChannelSearchByViewInput, ChannelSearchMetaInput } from '@waha/apps/mcp/tools/channels.zod';
export declare class ChannelTools extends McpController {
    constructor(api: WAHASelf);
    list({ session, ...query }: z.infer<typeof ChannelsListInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    create({ session, ...body }: z.infer<typeof ChannelCreateInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    delete({ session, id }: z.infer<typeof ChannelIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    get({ session, id }: z.infer<typeof ChannelIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    previewMessages({ session, id, ...query }: z.infer<typeof ChannelPreviewMessagesInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    follow({ session, id }: z.infer<typeof ChannelIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    unfollow({ session, id }: z.infer<typeof ChannelIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    mute({ session, id }: z.infer<typeof ChannelIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    unmute({ session, id }: z.infer<typeof ChannelIdInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    searchByView({ session, ...body }: z.infer<typeof ChannelSearchByViewInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    searchByText({ session, ...body }: z.infer<typeof ChannelSearchByTextInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getSearchViews({ session }: z.infer<typeof ChannelSearchMetaInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getSearchCountries({ session, }: z.infer<typeof ChannelSearchMetaInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    getSearchCategories({ session, }: z.infer<typeof ChannelSearchMetaInput>): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
}
