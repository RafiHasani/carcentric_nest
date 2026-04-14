import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch(HttpException)
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const exceptionResponse: any = exception.getResponse();

    // Standardizing the error response structure
    response.status(status).json({
      data: null,
      statusCode: status,
      message:
        typeof exceptionResponse === 'object'
          ? exceptionResponse.message
          : exceptionResponse || exception.message,
      error: exceptionResponse.error || 'Error',
    });
  }
}
