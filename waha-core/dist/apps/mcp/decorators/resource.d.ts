import type { ResourceMetadata } from '@modelcontextprotocol/sdk/server/mcp.js';
import { McpController } from '@waha/apps/mcp/decorators/controller';
export declare const RESOURCES_KEY: unique symbol;
export declare const RESOURCE_TEMPLATES_KEY: unique symbol;
export interface ResourceDef {
    name: string;
    uri: string;
    config: ResourceMetadata;
    method: string;
}
export interface ResourceTemplateDef {
    name: string;
    uriTemplate: string;
    config: ResourceMetadata;
    method: string;
}
export declare function Resource(name: string, uri: string, config?: ResourceMetadata): (target: object, propertyKey: string) => void;
export declare function ResourceTemplate(name: string, uriTemplate: string, config?: ResourceMetadata): (target: object, propertyKey: string) => void;
export declare function getResources(controller: McpController): ResourceDef[];
export declare function getResourceTemplates(controller: McpController): ResourceTemplateDef[];
