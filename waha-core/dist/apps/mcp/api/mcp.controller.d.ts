import type { Request, Response } from 'express';
import { McpService } from '../mcp.service';
export declare class McpController {
    private readonly mcp;
    constructor(mcp: McpService);
    post(req: Request, res: Response): Promise<void>;
}
