export declare function TextMcpResponse(text: string): {
    content: {
        type: "text";
        text: string;
    }[];
};
export declare function JsonMcpToolResponse(value: unknown): {
    content: {
        type: "text";
        text: string;
    }[];
};
export declare function ImageMcpResponse(buffer: Buffer): {
    content: {
        type: "image";
        data: string;
        mimeType: string;
    }[];
};
export declare function JsonMcpResponse(uri: URL, data: any): {
    contents: {
        uri: string;
        mimeType: string;
        text: string;
    }[];
};
