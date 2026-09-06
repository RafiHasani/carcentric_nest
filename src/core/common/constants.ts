import { SortOrder } from '@elastic/elasticsearch/lib/api/types';

export class Constants {
  static readonly PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,25}$/;

  static readonly MAX_LOGIN_ATTEMPTS = 5;
  static readonly PAGE_LIMIT = 12;
  static readonly ASC_SORT: SortOrder = 'asc';
  static readonly DESC_SORT: SortOrder = 'desc';

  static usersBucket = 'users';
  static carsBucket = 'cars';
  static documentsBucket = 'documents';
}
