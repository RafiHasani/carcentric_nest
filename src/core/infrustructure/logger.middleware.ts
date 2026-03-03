import { Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl } = req;
    const startTime = Date.now();

    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const { statusCode } = res;

      this.logger.log(`${method} ${originalUrl} ${statusCode} - ${duration}ms`);
    });

    res.on('error', (error) => {
      const duration = Date.now() - startTime;
      this.logger.error(
        `ERROR ${method} ${originalUrl} - ${duration}ms`,
        error.stack,
      );
    });

    next();
  }
}
