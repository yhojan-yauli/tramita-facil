import { NextFunction, Request, Response } from 'express';
export declare function injectTraceContext(req: Request, res: Response, next: NextFunction): void;
