import {
  BadRequestException,
  HttpException,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';

export function generateError(error): any {
  if (error instanceof NotFoundException) {
    throw error;
  }

  if (error instanceof HttpException) {
    const status = error.getStatus();
    const response = error.getResponse() as any;
    if (status === HttpStatus.BAD_REQUEST) {
      if (Array.isArray(response.message)) {
        throw new BadRequestException({
          message: 'Form validation error',
          errors: response.message,
        });
      } else if (
        typeof response.message === 'object' &&
        response.message.errors
      ) {
        throw new BadRequestException({
          message: 'Form validation error',
          errors: response.message.errors,
        });
      } else {
        throw new BadRequestException({
          message: response.message || 'Bad request',
          errors: response.errors || [],
        });
      }
    }
    throw error;
  }

  throw new Error(`Internal server error`);
}
