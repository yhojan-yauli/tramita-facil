import { ArgumentMetadata, ValidationPipe, ValidationPipeOptions } from '@nestjs/common';
export declare class WAHAValidationPipe extends ValidationPipe {
    constructor(options?: ValidationPipeOptions);
    transform(value: any, metadata: ArgumentMetadata): Promise<any>;
}
