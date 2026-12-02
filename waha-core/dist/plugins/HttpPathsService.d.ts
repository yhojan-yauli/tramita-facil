export interface HttpPathInclude {
    accessLog?: boolean;
    authBasic?: boolean;
    authApiKey?: boolean;
    metrics?: boolean;
}
export interface HttpPathContribution {
    prefix: string;
    include?: HttpPathInclude;
}
export declare class HttpPathsService {
    private contributions;
    register(...contributions: HttpPathContribution[]): void;
    isAccessLogIgnored(url: string): boolean;
    globalAuthExcludePrefixes(): string[];
    isHttpMetricsIgnored(pathname: string): boolean;
    apiKeyRoutes(): string[];
}
