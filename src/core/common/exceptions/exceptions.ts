import {
  HttpException,
  HttpStatus,
  UnauthorizedException,
} from '@nestjs/common';

/**
 * Base Exception (optional but recommended)
 */
class BaseHttpException extends HttpException {
  constructor(message: string, status: HttpStatus, error: string) {
    super(
      {
        data: null,
        statusCode: status,
        message,
        error,
      },
      status,
    );
  }
}

/**
 * 409 Conflict
 */
export class DuplicateUsernameException extends BaseHttpException {
  constructor(username: string) {
    super(
      `The username '${username}' is already taken.`,
      HttpStatus.CONFLICT,
      'Conflict',
    );
  }
}

export class DuplicateEmailException extends BaseHttpException {
  constructor(email: string) {
    super(
      `The email '${email}' is already in use.`,
      HttpStatus.CONFLICT,
      'Conflict',
    );
  }
}

/**
 * 404 Not Found
 */
export class UserNotFoundException extends BaseHttpException {
  constructor(identifier: string | number) {
    super(
      `User with ID/Username '${identifier}' was not found.`,
      HttpStatus.NOT_FOUND,
      'Not Found',
    );
  }
}

/**
 * 404 Not Found
 */
export class NotFoundException extends BaseHttpException {
  constructor(identifier: string | number) {
    super(`'${identifier}'`, HttpStatus.NOT_FOUND, 'Not Found');
  }
}

/**
 * 401 Unauthorized
 */
export class InvalidCredentialsException extends BaseHttpException {
  constructor() {
    super(
      'The username or password you entered is incorrect.',
      HttpStatus.UNAUTHORIZED,
      'Unauthorized',
    );
  }
}

export class UnauthorizedRequestException extends BaseHttpException {
  constructor() {
    super('Unauthorized', HttpStatus.UNAUTHORIZED, 'Unauthorized');
  }
}

export class OperationFailedException extends BaseHttpException {
  constructor(customMessage?: string) {
    super(
      customMessage ?? 'Operation Processing Failed',
      HttpStatus.BAD_REQUEST,
      'OperationFailed',
    );
  }
}

/**
 * 403 Forbidden
 */
export class InsufficientPermissionsException extends BaseHttpException {
  constructor() {
    super(
      'You do not have the required permissions to perform this action.',
      HttpStatus.FORBIDDEN,
      'Forbidden',
    );
  }
}

/**
 * 400 Bad Request
 */
export class ValidationFailedException extends BaseHttpException {
  constructor(reason: string) {
    super(reason, HttpStatus.BAD_REQUEST, 'Bad Request');
  }
}

/**
 * 410 Gone
 */
export class ResourceDeletedException extends BaseHttpException {
  constructor(resource: string) {
    super(
      `The requested ${resource} has been permanently removed.`,
      HttpStatus.GONE,
      'Gone',
    );
  }
}
