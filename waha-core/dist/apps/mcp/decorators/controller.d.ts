import { WAHASelf } from '@waha/apps/app_sdk/waha/WAHASelf';
import { AxiosRequestConfig } from 'axios';
export declare class McpController {
    protected readonly api: WAHASelf;
    constructor(api: WAHASelf);
    protected request(config: AxiosRequestConfig<any>): Promise<import("axios").AxiosResponse<any, any, {}, any>>;
    protected textRequest(config: AxiosRequestConfig): Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    protected imageRequest(url: string): Promise<{
        content: {
            type: "image";
            data: string;
            mimeType: string;
        }[];
    }>;
    protected scopedApiKey(url: string, session: string): Promise<string | null>;
    protected mediaApiKey(session: string): Promise<string | null>;
    protected controlApiKey(session: string): Promise<string | null>;
}
