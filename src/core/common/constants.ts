export class Constants {
  static readonly PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,25}$/;

  static readonly MAX_LOGIN_ATTEMPTS = 5;
  static readonly PAGE_LIMIT = 12;
}
