// import {
//   ExceptionFilter,
//   Catch,
//   ArgumentsHost,
//   HttpException,
//   HttpStatus,
//   Logger,
// } from '@nestjs/common';

// @Catch()
// export class AllExceptionsFilter implements ExceptionFilter {
//   private readonly logger = new Logger(AllExceptionsFilter.name);

//   catch(exception: unknown, host: ArgumentsHost) {
//     const ctx = host.switchToHttp();
//     // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
//     const response = ctx.getResponse();
//     // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
//     const request = ctx.getRequest();

//     let status: number;
//     let message: string | object;

//     if (exception instanceof HttpException) {
//       status = exception.getStatus();
//       message = exception.getResponse();
//     } else {
//       status = HttpStatus.INTERNAL_SERVER_ERROR;
//       message = {
//         message: 'Internal server error',
//         // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
//         error: (exception as any)?.message || exception,
//       };
//     }

//     this.logger.error(
//       `HTTP Status: ${status} Error Message: ${JSON.stringify(message)}`,
//     );

//     // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
//     response.status(status).json({
//       statusCode: status,
//       // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
//       path: request.url,
//       timestamp: new Date().toISOString(),
//       ...(typeof message === 'object' ? message : { message }),
//     });
//   }
// }
