import { Type } from '@nestjs/common';
import { HttpPathContribution } from '@waha/plugins/HttpPathsService';
export declare class HttpPathsModule {
}
export declare function HttpPathsRegistration(...contributions: HttpPathContribution[]): Type<any>;
